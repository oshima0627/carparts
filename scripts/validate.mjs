#!/usr/bin/env node
/**
 * 適合データの機械検証。公開してよい行だけを通す。
 * - スキーマ（data/schema.json）に無いキーは落とす。価格・在庫・ASIN・アフィリエイトIDはスキーマに無い。
 * - 禁止キーは入れ子のどこにあっても落とす。
 * - 出典は https のメーカー公式のみ。通販・個人サイト・まとめサイトは落とす。
 * - すべてのレコードの車種が data/vehicles.json のどれかに対応することを確かめる。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA = path.join(ROOT, "data");
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const CATEGORIES = ["oil-filter", "wiper", "ac-filter", "battery", "brake-pad"];

export const FORBIDDEN_KEYS = new Set([
  "price", "stock", "asin", "ASIN", "affiliateId", "associateTag", "rakutenAffiliateId", "moshimoAId",
  "amazonUrl", "affiliateUrl", "tag",
]);

const PLACEHOLDER = /TODO|TBD|仮の|サンプル型番|example\.com|placeholder|FIXTURE|TEST-MODEL|XXXX/i;

// 出典にしてはいけないホスト（通販・価格比較・個人投稿・まとめ）。
export const BLOCKED_SOURCE_HOSTS = [
  "amazon.", "rakuten.", "yahoo.", "monotaro.", "minkara.", "kakaku.com", "mercari.", "shopping.yahoo",
  "askul.", "lohaco.", "paypaymall", "au-pay", "qoo10.", "wowma.", " parts-erabi", "response.jp",
];

// 出典として認めるメーカー公式ホスト。増やすときは公式サイトであることを確かめてから足す。
export const OFFICIAL_SOURCE_HOSTS = [
  "denso.com",
  "am.denso.com",
  "nwb.co.jp",
  "denso-wipersys.com",
  "gyb.gs-yuasa.com",
  "gs-yuasa.com",
  "panasonic.jp",
  "aftermarket.astemo.com",
  "astemo.com",
  "akebono-brake.com",
  "piaa.co.jp",
  "toyota.jp",
  "honda.co.jp",
  "nissan.co.jp",
  "suzuki.co.jp",
  "daihatsu.co.jp",
];

const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

function forbidKeys(obj, trail, errors) {
  if (Array.isArray(obj)) return obj.forEach((x, i) => forbidKeys(x, trail + "[" + i + "]", errors));
  if (!isObj(obj)) return;
  for (const [k, v] of Object.entries(obj)) {
    if (FORBIDDEN_KEYS.has(k)) errors.push(trail + "." + k + ": 価格・在庫・ASIN・アフィリエイトIDはデータに置かない");
    forbidKeys(v, trail + "." + k, errors);
  }
}

function checkKeys(obj, allowed, required, trail, errors) {
  for (const k of Object.keys(obj)) if (!allowed.includes(k)) errors.push(trail + "." + k + ": スキーマに無いキー");
  for (const k of required) if (!(k in obj)) errors.push(trail + "." + k + ": 必須");
}

function str(obj, key, trail, errors) {
  if (typeof obj[key] !== "string" || !obj[key].trim()) {
    errors.push(trail + "." + key + ": 空でない文字列が必要");
    return "";
  }
  return obj[key].trim();
}

export function checkSourceUrl(url) {
  let u;
  try { u = new URL(url); } catch { return "URLとして読めない"; }
  if (u.protocol !== "https:") return "https の公式URLが必要";
  const host = u.hostname.toLowerCase();
  if (BLOCKED_SOURCE_HOSTS.some((b) => host.includes(b.trim()))) return "通販・個人サイトは出典にしない: " + host;
  if (!OFFICIAL_SOURCE_HOSTS.some((h) => host === h || host.endsWith("." + h))) return "公式出典ホストの一覧に無い: " + host;
  return null;
}

export function validateDataset(data, { file = "dataset", categorySlugs = CATEGORIES } = {}) {
  const errors = [];
  if (!isObj(data)) return { ok: false, errors: [file + ": オブジェクトではない"] };
  forbidKeys(data, file, errors);
  checkKeys(data, ["schemaVersion", "category", "updated", "records"], ["schemaVersion", "category", "updated", "records"], file, errors);
  if (data.schemaVersion !== 1) errors.push(file + ": schemaVersion は 1");
  const category = str(data, "category", file, errors);
  if (category && !categorySlugs.includes(category)) errors.push(file + ": 未定義のカテゴリ「" + category + "」");
  if (typeof data.updated !== "string" || !DATE.test(data.updated)) errors.push(file + ": updated は YYYY-MM-DD");
  if (!Array.isArray(data.records)) return { ok: false, errors: [...errors, file + ": records は配列"] };

  const ids = new Set();
  data.records.forEach((rec, i) => {
    const t = file + ".records[" + i + "]";
    if (!isObj(rec)) return errors.push(t + ": オブジェクトではない");
    checkKeys(rec, ["id", "vehicle", "category", "part", "fit", "notes", "source"], ["id", "vehicle", "category", "part", "fit", "source"], t, errors);
    const id = str(rec, "id", t, errors);
    if (id && !/^[a-z0-9][a-z0-9-]*$/.test(id)) errors.push(t + ".id: 英小文字・数字・ハイフンのみ");
    if (id) {
      if (ids.has(id)) errors.push(t + ".id: ファイル内で重複「" + id + "」");
      ids.add(id);
    }
    if (rec.category !== category) errors.push(t + ".category: ファイルの category「" + category + "」と一致しない");

    if (!isObj(rec.vehicle)) errors.push(t + ".vehicle: オブジェクトが必要");
    else {
      checkKeys(rec.vehicle, ["maker", "model", "modelCode", "yearRange", "engine", "gradeNote"], ["maker", "model", "modelCode", "yearRange"], t + ".vehicle", errors);
      for (const k of ["maker", "model", "modelCode", "yearRange"]) str(rec.vehicle, k, t + ".vehicle", errors);
      for (const k of ["engine", "gradeNote"]) if (k in rec.vehicle) str(rec.vehicle, k, t + ".vehicle", errors);
    }

    if (!isObj(rec.part)) errors.push(t + ".part: オブジェクトが必要");
    else {
      checkKeys(rec.part, ["kind", "maker", "partNumber", "name", "position"], ["kind", "maker", "partNumber"], t + ".part", errors);
      if (!["genuine", "compatible"].includes(rec.part.kind)) errors.push(t + ".part.kind: genuine か compatible");
      str(rec.part, "maker", t + ".part", errors);
      const pn = str(rec.part, "partNumber", t + ".part", errors);
      if (pn && /[－―]/.test(pn)) errors.push(t + ".part.partNumber: 全角ハイフンを含む（半角 - にそろえる）");
      for (const k of ["name", "position"]) if (k in rec.part) str(rec.part, k, t + ".part", errors);
    }

    if (!["compatible", "not-compatible", "conditional"].includes(rec.fit)) errors.push(t + ".fit: compatible / not-compatible / conditional");
    if (rec.fit === "conditional" && !(typeof rec.notes === "string" && rec.notes.trim())) errors.push(t + ": conditional には条件を notes に書く");
    if ("notes" in rec) str(rec, "notes", t, errors);

    if (!isObj(rec.source)) errors.push(t + ".source: 公式一次情報の出典が必要");
    else {
      checkKeys(rec.source, ["url", "title", "verifiedOn"], ["url", "title", "verifiedOn"], t + ".source", errors);
      const url = str(rec.source, "url", t + ".source", errors);
      str(rec.source, "title", t + ".source", errors);
      if (typeof rec.source.verifiedOn !== "string" || !DATE.test(rec.source.verifiedOn)) errors.push(t + ".source.verifiedOn: YYYY-MM-DD");
      if (url) {
        const why = checkSourceUrl(url);
        if (why) errors.push(t + ".source.url: " + why);
      }
    }

    if (PLACEHOLDER.test(JSON.stringify(rec))) errors.push(t + ": 公開データにプレースホルダやテスト用の語がある");
  });
  return { ok: errors.length === 0, errors };
}

export function normalizeText(s) {
  return String(s || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s\-‐‑–—・･_]/g, "");
}

export function vehicleMatches(vehicle, v) {
  if (vehicle.maker !== v.maker) return false;
  const m = normalizeText(vehicle.model);
  return [v.model, ...(v.aliases || [])].some((a) => m.startsWith(normalizeText(a)));
}

export function loadAll({ dataDir = DATA } = {}) {
  const errors = [];
  const site = JSON.parse(fs.readFileSync(path.join(ROOT, "content", "site.json"), "utf8"));
  const slugs = site.categories.map((c) => c.slug);
  if (JSON.stringify([...slugs].sort()) !== JSON.stringify([...CATEGORIES].sort())) errors.push("content/site.json のカテゴリ slug が想定と違う");
  if (typeof site.affiliateEnabled !== "boolean") errors.push("content/site.json: affiliateEnabled は boolean");
  if (site.affiliateEnabled && !site.associateTag) errors.push("content/site.json: affiliateEnabled=true だが associateTag が空");
  {
    const af = site.affiliates || {};
    for (const k of ["rakuten", "yahoo"]) for (const p of ["a_id", "p_id", "pc_id", "pl_id"]) if (!/^\d+$/.test(String(af[k]?.[p] ?? ""))) errors.push("content/site.json affiliates." + k + "." + p + " が数字でない");
    if (!/^https:\/\/af\.moshimo\.com\/af\/c\/click\?a_id=\d+/.test(String(af.carclub?.url ?? ""))) errors.push("content/site.json affiliates.carclub.url がもしものクリックURLでない");
    if (!/^https:\/\/px\.a8\.net\/svt\/ejp\?a8mat=/.test(String(af.hidya?.url ?? ""))) errors.push("content/site.json affiliates.hidya.url がA8のリンクでない");
    if (!/^https:\/\/px\.a8\.net\/svt\/ejp\?a8mat=/.test(String(af.autoway?.url ?? ""))) errors.push("content/site.json affiliates.autoway.url がA8のリンクでない");
    if (!/^https:\/\/www\d+\.a8\.net\/0\.gif\?a8mat=/.test(String(af.autoway?.pixel ?? ""))) errors.push("content/site.json affiliates.autoway.pixel がA8の計測ピクセルでない");
    if (JSON.stringify(af).includes("tekigouhyou.hidya.co.jp")) errors.push("content/site.json affiliates: 成果対象外URL tekigouhyou.hidya.co.jp を含む");
  }

  const vehicles = JSON.parse(fs.readFileSync(path.join(dataDir, "vehicles.json"), "utf8")).vehicles;
  const vslugs = new Set();
  for (const v of vehicles) {
    if (!/^[a-z0-9-]+$/.test(v.slug)) errors.push("vehicles.json: slug が不正 " + v.slug);
    if (vslugs.has(v.slug)) errors.push("vehicles.json: slug 重複 " + v.slug);
    vslugs.add(v.slug);
  }
  for (const s of site.popularVehicles || []) if (!vslugs.has(s)) errors.push("site.json popularVehicles: 未定義の slug " + s);

  const datasets = [];
  const allIds = new Map();
  for (const slug of slugs) {
    const f = path.join(dataDir, slug + ".json");
    if (!fs.existsSync(f)) { errors.push(f + ": ファイルが無い"); continue; }
    let data;
    try { data = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { errors.push(f + ": JSON を読めない " + e.message); continue; }
    const r = validateDataset(data, { file: "data/" + slug + ".json", categorySlugs: slugs });
    errors.push(...r.errors);
    if (data.category !== slug) errors.push("data/" + slug + ".json: ファイル名と category が一致しない");
    for (const rec of data.records || []) {
      if (rec && rec.id) {
        if (allIds.has(rec.id)) errors.push("id が全体で重複「" + rec.id + "」（" + allIds.get(rec.id) + " と data/" + slug + ".json）");
        allIds.set(rec.id, "data/" + slug + ".json");
      }
      if (rec && rec.vehicle && !vehicles.some((v) => vehicleMatches(rec.vehicle, v))) {
        errors.push("data/" + slug + ".json " + rec.id + ": 車種「" + rec.vehicle.maker + " " + rec.vehicle.model + "」が vehicles.json に無い");
      }
    }
    datasets.push(data);
  }
  for (const name of fs.readdirSync(dataDir)) {
    if (name.endsWith(".json") && !["schema.json", "vehicles.json"].includes(name) && !slugs.includes(name.replace(/\.json$/, ""))) {
      errors.push("data/" + name + ": 未定義カテゴリのファイル");
    }
  }
  return { errors, datasets, vehicles, site };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { errors, datasets } = loadAll();
  if (errors.length) {
    console.error("validate: " + errors.length + " 件のエラー");
    for (const e of errors) console.error(" - " + e);
    process.exit(1);
  }
  const total = datasets.reduce((n, d) => n + d.records.length, 0);
  console.log("validate: エラー0（" + datasets.length + " カテゴリ / " + total + " レコード）");
  for (const d of datasets) console.log("  " + d.category + ": " + d.records.length);
}
