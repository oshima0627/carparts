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
