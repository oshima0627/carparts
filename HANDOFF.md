# HANDOFF

最終更新: **2026-12-23**（もしもアフィリエイト・A8.net のリンクを組み込み。このファイルだけ読めば再開できる状態を保つ。**継ぎ足さず書き直す。履歴は git log。**）

---

## 1. いま何をしているのか

車種・型式・年式から適合する車用消耗品を逆引きするサイト「**車パーツ適合帳**」。

| | |
|---|---|
| 公開URL | **https://carparts.nexeed-lab.com/**（Cloudflare Workers Static Assets、Worker 名 `carparts`） |
| リポジトリ | `github.com/oshima0627/carparts`（Public、`main`） |
| ローカル | `/workspace/carparts` |
| 構成 | Next.js 16（App Router）+ TypeScript + Tailwind CSS 4、`output: 'export'` → `out/` |
| 配信 | `wrangler.jsonc`（Workers Static Assets、`out/`、`custom_domain: true`）。Workers Builds の Git 連携は未設定のため、`out/` を Cloudflare MCP から手動アップロードしてデプロイしている |
| 適合データ | **192件**（オイルフィルター 45 / ワイパー 42 / エアコンフィルター 60 / バッテリー 29 / ブレーキパッド 16）、13車種、確認日はすべて `2026-12-23` |
| Search Console | `sc-domain:nexeed-lab.com` に `sitemap.xml` 送信済み |

## 2. アフィリエイト

設定の正は `content/site.json`（`associateTag` / `affiliates`）。URL 生成は `lib/affiliate-urls.ts`（純関数）と `lib/affiliate.ts`。

| 案件 | 経路 | 置き場所 |
|---|---|---|
| Amazon（`nexeedcar-22`） | Amazonアソシエイト | 各カードの「Amazonで探す」、Amazon のお得ハイライト |
| 楽天市場（`a_id=6012487`） | もしもアフィリエイト どこでもリンク | 各カードの「楽天で探す」、トップの「品番で通販サイトを探す」 |
| Yahoo!ショッピング（`a_id=6012500`） | もしもアフィリエイト どこでもリンク | 各カードの「Yahoo!で探す」、トップの「品番で通販サイトを探す」 |
| Carclub（`a_id=6012497`） | もしもアフィリエイト | `components/ShopHighlight.tsx` の PR 枠 |
| HID屋（`a8mat=4BIXKL+BVHDR6+54H4+61JSI`） | A8.net（計測ピクセル付き） | `components/ShopHighlight.tsx` の PR 枠。成果対象外の `tekigouhyou.hidya.co.jp` へはリンクしない |

- PR 枠は PR バッジ付きで、コンテンツの間に分散配置（連続させない）。
- 広告リンクはすべて `target="_blank"` と `rel="nofollow sponsored noopener noreferrer"`。
- フッターと `/privacy/` に Amazon・もしもアフィリエイト・A8.net の開示文言を表示。

## 3. 検証

```bash
npm run validate && npm test && npm run build
```

- validate エラー0、test 8件合格（リンク生成4件を含む）、build 成功（26ページ）。
- 375px / 320px 幅で横スクロールなし。

## 4. データの注意点

- N-BOX のオイルフィルターは、デンソーのスポーツオイルフィルター適合表に掲載が無いため未収録。
- ヤリスのブレーキパッドは Astemo カタログで該当を確認できなかったため未収録。
- プリウス ZVW50 の 2015年12月〜2017年11月のワイパーは、NWB 適合表で「注2：特殊結合」とされ品番が無いため未収録。
- GSユアサの適合検索ページには「無断で複製・転載」を禁じる注意書きがある。当サイトは品番と出典リンクのみを掲載している。

## 5. 判断待ち

- なし
