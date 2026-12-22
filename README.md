# 車パーツ適合帳（carparts）

車種・型式・年式から、適合する車用消耗品を逆引きするサイト。
型番パーツ帳（`oshima0627/parts`）の仕組みを自動車用品に特化したもの。

- 公開URL（予定）: https://carparts.nexeed-lab.com/
- 対象カテゴリ: オイルフィルター / ワイパー / エアコンフィルター / バッテリー / ブレーキパッド
- 運営者: 大島 直孝（Nexeed Lab）

## 条件

- 適合データはメーカー公式の適合表・カタログ・適合検索で直接確認できたものだけを載せる。推測・記憶による型番は載せない。
- 通販サイト・個人サイト・まとめサイトは出典にしない。
- 価格・在庫・ASIN・アフィリエイトIDはデータに持たない（`npm run validate` が検出して落とす）。

## 技術構成

- Next.js（App Router）+ TypeScript + Tailwind CSS
- `output: 'export'` による完全静的出力（`out/`）
- Cloudflare Workers Static Assets で `out/` を配信（`wrangler.jsonc`、カスタムドメイン `carparts.nexeed-lab.com`）

## ディレクトリ

| パス | 内容 |
|---|---|
| `app/` | ページ（トップ、カテゴリ、車種、ガイド、運営方針、プライバシー）、`sitemap.ts`、`robots.ts` |
| `components/` | 適合パーツカード、検索窓、お得ハイライト枠など |
| `lib/` | データ読み込み、検索の正規化、Amazonリンク組み立て |
| `data/` | 適合データ（カテゴリごと）と `vehicles.json`、`schema.json` |
| `content/site.json` | サイト設定（アフィリエイト、robots方針、OGP） |
| `scripts/validate.mjs` | データ検証 |
| `worker/index.js` | Workers の薄い入口（ASSETS へ渡すだけ） |
| `docs/data-schema.md` | データスキーマの説明 |

## コマンド

```bash
npm install
npm run validate   # データ検証
npm test           # 検証スクリプトのテスト
npm run build      # validate → next build → out/
npm run preview    # ビルドして wrangler dev
```

現在の状況は `HANDOFF.md` を見る。
