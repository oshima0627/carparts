# HANDOFF

最終更新: **2026-12-23**（初期リリース版をローカルで構築。このファイルだけ読めば再開できる状態を保つ。**継ぎ足さず書き直す。履歴は git log。**）

---

## 1. いま何をしているのか

車種・型式・年式から適合する車用消耗品を逆引きするサイト「**車パーツ適合帳**」の初期リリース版。

| | |
|---|---|
| 公開URL（予定） | **https://carparts.nexeed-lab.com/** |
| リポジトリ（予定） | `github.com/oshima0627/carparts`（**未作成**） |
| ローカル | `/workspace/carparts`（git init 済み、初回コミット済み） |
| 構成 | Next.js 16（App Router）+ TypeScript + Tailwind CSS 4、`output: 'export'` → `out/` |
| 配信設定 | `wrangler.jsonc`（Workers Static Assets、`out/`、`custom_domain: true`） |
| 適合データ | **192件**（オイルフィルター 45 / ワイパー 42 / エアコンフィルター 60 / バッテリー 29 / ブレーキパッド 16） |
| 車種 | 13車種（プリウス、アクア、ヤリス、ハリアー、カローラ クロス、カローラ スポーツ、N-BOX、フィット、ヴェゼル、セレナ、スペーシア、ジムニー、タント） |
| 確認日 | すべて `2026-12-23` |
| アフィリエイト | `content/site.json` は `affiliateEnabled: false`、`associateTag: "nexeedcar-22"`。Amazonアソシエイトへの登録と専用ID発行が済んだら `true` にする |

## 2. 検証結果

- `npm run validate`: エラー0
- `npm test`: 4件すべて合格
- `npm run build`: 成功。`out/` に全ページ、`sitemap.xml`、`robots.txt`、`404.html`
- 375px / 320px 幅で全ページ横スクロールなし（Playwright で scrollWidth = clientWidth を確認）

## 3. データの注意点

- N-BOX のオイルフィルターは、デンソーのスポーツオイルフィルター適合表に掲載が無いため未収録。
- ヤリスのブレーキパッドは Astemo カタログで該当を確認できなかったため未収録。
- プリウス ZVW50 の 2015年12月〜2017年11月のワイパーは、NWB 適合表で「注2：特殊結合」とされ品番が無いため未収録。
- デンソーのスポーツオイルフィルター適合表（www.denso.com）は curl だと 403。WebFetch では取得できた。
- GSユアサの適合検索ページには「無断で複製・転載」を禁じる注意書きがある。当サイトは品番と出典リンクのみを掲載している。公開前に掲載範囲の扱いを確認するのが安全。

## 4. 次の公開ステップ

1. 大島さんが `oshima0627/carparts` を作成（Public か Private かは運用に合わせる）
2. `git remote add origin ...` → `git push -u origin main`
3. Cloudflare Workers Builds に Git 連携（ビルドコマンド `npm run build`、デプロイ `npx wrangler deploy`、Root directory は `/`）。`custom_domain` により `carparts.nexeed-lab.com` の DNS と証明書は自動作成される想定
4. Search Console にプロパティを追加し、`sitemap.xml` を送信
5. Amazonアソシエイトに `carparts.nexeed-lab.com` を登録し、専用トラッキングID `nexeedcar-22` を確認 → `affiliateEnabled: true` にして再ビルド

## 5. 判断待ち

- なし（公開作業は上記の順で進める想定）
