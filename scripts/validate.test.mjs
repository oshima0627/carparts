import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { validateDataset, checkSourceUrl, loadAll } from "./validate.mjs";

const base = () => JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", "wiper.json"), "utf8"));

test("公開データは検証を通る", () => {
  const { errors } = loadAll();
  assert.deepEqual(errors, []);
});

test("禁止キー（価格・ASIN・アソシエイトID）を検出する", () => {
  for (const k of ["price", "asin", "associateTag", "stock"]) {
    const d = base();
    d.records[0][k] = "x";
    const r = validateDataset(d, { file: "fixture" });
    assert.equal(r.ok, false, k);
  }
});

test("通販サイトの出典を拒否する", () => {
  assert.ok(checkSourceUrl("https://www.amazon.co.jp/dp/B000000000"));
  assert.ok(checkSourceUrl("https://item.rakuten.co.jp/x/"));
  assert.ok(checkSourceUrl("https://minkara.carview.co.jp/"));
  assert.ok(checkSourceUrl("http://www.denso.com/"));
  assert.equal(checkSourceUrl("https://www.nwb.co.jp/pdf/compatibility/2026-2027.pdf"), null);
});

test("出典なし・不正な fit を拒否する", () => {
  const d = base();
  delete d.records[0].source;
  assert.equal(validateDataset(d, { file: "fixture" }).ok, false);
  const e = base();
  e.records[0].fit = "maybe";
  assert.equal(validateDataset(e, { file: "fixture" }).ok, false);
});

// ---- アフィリエイトリンク生成 ----
const { amazonSearchUrl, rakutenSearchUrl, yahooSearchUrl, moshimoClickUrl } = await import("../lib/affiliate-urls.ts");
const siteJson = JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", "site.json"), "utf8"));

test("Amazon 検索リンクは tag=nexeedcar-22 を付ける", () => {
  assert.equal(
    amazonSearchUrl("04152-37010", { affiliateEnabled: siteJson.affiliateEnabled, associateTag: siteJson.associateTag }),
    "https://www.amazon.co.jp/s?k=04152-37010&tag=nexeedcar-22",
  );
});

test("もしも 楽天市場リンクは指定どおりのパラメータと二重エンコードの遷移先を持つ", () => {
  const ids = siteJson.affiliates.rakuten;
  assert.deepEqual([ids.a_id, ids.p_id, ids.pc_id, ids.pl_id], ["6012487", "54", "54", "616"]);
  assert.equal(
    rakutenSearchUrl("04152-37010", ids),
    "https://af.moshimo.com/af/c/click?a_id=6012487&p_id=54&pc_id=54&pl_id=616&url=" +
      encodeURIComponent("https://search.rakuten.co.jp/search/mall/" + encodeURIComponent("04152-37010") + "/"),
  );
  const u = new URL(rakutenSearchUrl("DNTN 1/2", ids));
  assert.equal(u.searchParams.get("url"), "https://search.rakuten.co.jp/search/mall/DNTN%201%2F2/");
});

test("もしも Yahoo!ショッピングリンクは指定どおりのパラメータと遷移先を持つ", () => {
  const ids = siteJson.affiliates.yahoo;
  assert.deepEqual([ids.a_id, ids.p_id, ids.pc_id, ids.pl_id], ["6012500", "1225", "1925", "19142"]);
  assert.equal(
    yahooSearchUrl("04152-37010", ids),
    "https://af.moshimo.com/af/c/click?a_id=6012500&p_id=1225&pc_id=1925&pl_id=19142&url=" +
      encodeURIComponent("https://shopping.yahoo.co.jp/search?p=" + encodeURIComponent("04152-37010")),
  );
  const u = new URL(yahooSearchUrl("A&B", ids));
  assert.equal(u.searchParams.get("url"), "https://shopping.yahoo.co.jp/search?p=A%26B");
});

test("Carclub と HID屋 のリンク・計測ピクセルが提携時の値と一致し、成果対象外URLを含まない", () => {
  assert.equal(siteJson.affiliates.carclub.url, "https://af.moshimo.com/af/c/click?a_id=6012497&p_id=3788&pc_id=9317&pl_id=92550");
  assert.equal(siteJson.affiliates.hidya.url, "https://px.a8.net/svt/ejp?a8mat=4BIXKL+BVHDR6+54H4+61JSI");
  assert.equal(siteJson.affiliates.hidya.pixel, "https://www13.a8.net/0.gif?a8mat=4BIXKL+BVHDR6+54H4+61JSI");
  assert.ok(!JSON.stringify(siteJson.affiliates).includes("tekigouhyou.hidya.co.jp"));
  assert.equal(moshimoClickUrl({ a_id: "1", p_id: "2", pc_id: "3", pl_id: "4" }, "https://example.com/?a=1&b=2").endsWith("&url=https%3A%2F%2Fexample.com%2F%3Fa%3D1%26b%3D2"), true);
});

test("オートウェイ（A8.net）のリンクURL・計測ピクセルが提携時の値と一致する", () => {
  assert.equal(siteJson.affiliates.autoway.url, "https://px.a8.net/svt/ejp?a8mat=4BIXKL+CC5IOY+130Q+674EQ");
  assert.equal(siteJson.affiliates.autoway.pixel, "https://www11.a8.net/0.gif?a8mat=4BIXKL+CC5IOY+130Q+674EQ");
  assert.equal(siteJson.affiliates.autoway.programId, "s00000005057001");
  assert.equal(siteJson.affiliates.a8Enabled, true);
});
