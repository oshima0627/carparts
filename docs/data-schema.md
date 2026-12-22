# 適合データスキーマ

適合データの正は `data/<category>.json`。形式は `data/schema.json`（JSON Schema draft 2020-12）に対応し、`scripts/validate.mjs` が機械検証する。

## ファイル

| ファイル | category |
|---|---|
| `data/oil-filter.json` | `oil-filter`（オイルフィルター） |
| `data/wiper.json` | `wiper`（ワイパーブレード・替えゴム） |
| `data/ac-filter.json` | `ac-filter`（エアコンフィルター） |
| `data/battery.json` | `battery`（バッテリー） |
| `data/brake-pad.json` | `brake-pad`（ブレーキパッド） |
| `data/vehicles.json` | 車種ページ（`/vehicles/[slug]/`）の単位と検索用の別名 |
| `data/schema.json` | スキーマ定義 |

ファイル名と `category` は一致させる。

## データセット

```json
{
  "schemaVersion": 1,
  "category": "wiper",
  "updated": "2026-12-23",
  "records": [ ... ]
}
```

## レコード

| キー | 必須 | 内容 |
|---|---|---|
| `id` | ○ | 全体で一意。英小文字・数字・ハイフン |
| `vehicle.maker` | ○ | 車両メーカー（トヨタ、ホンダ など） |
| `vehicle.model` | ○ | 車名（`vehicles.json` の車名または別名で始まること） |
| `vehicle.modelCode` | ○ | 車両型式。複数は「・」で並べる |
| `vehicle.yearRange` | ○ | 年式の範囲（出典の表記を西暦に直したもの） |
| `vehicle.engine` | | エンジン型式 |
| `vehicle.gradeNote` | | グレード・仕様の条件 |
| `category` | ○ | ファイルの `category` と同じ |
| `part.kind` | ○ | `genuine`（純正） / `compatible`（互換） |
| `part.maker` | ○ | 部品メーカー |
| `part.partNumber` | ○ | 品番・型式・呼番。全角ハイフンは使わない |
| `part.name` | | 部品名 |
| `part.position` | | 取付位置（運転席側、助手席側、フロント、リヤ など） |
| `fit` | ○ | `compatible` / `not-compatible` / `conditional` |
| `notes` | | 適合条件・注意点。`conditional` のときは必須 |
| `source.url` | ○ | 公式の https URL |
| `source.title` | ○ | 出典名 |
| `source.verifiedOn` | ○ | 確認日（YYYY-MM-DD） |

スキーマに無いキーは検証で落ちる。

## 禁止事項

- `price`、`stock`、`asin`、`associateTag`、`affiliateId` などのキーを置かない
- 出典に通販サイト（Amazon、楽天、Yahoo!、モノタロウ など）・みんカラなどの個人投稿・まとめサイトを使わない
- 出典ホストは `scripts/validate.mjs` の `OFFICIAL_SOURCE_HOSTS` にあるものだけ。追加するときは公式サイトであることを確かめる
- プレースホルダ（TODO、サンプル型番 など）を残さない

## 出典（初期データ）

| カテゴリ | 出典 |
|---|---|
| オイルフィルター | デンソー スポーツオイルフィルター 車種別適合表（`www.denso.com/cgi-bin/SOF/soundList.cgi`） |
| ワイパー | NWB（デンソーワイパシステムズ）ワイパー適合表 2026-2027 PDF |
| エアコンフィルター | デンソー クリーンエアフィルター 車種別品番適合表（2026年度版）PDF |
| バッテリー | GSユアサ クルマ用バッテリー適合検索（商品紹介ページ） |
| ブレーキパッド | 日立Astemo ブレーキパッド カタログ PDF |

### 表記の扱い

- ワイパーは NWB の「デザインワイパー（D品番）」の呼番を採用し、運転席側・助手席側を別レコードにした。
- エアコンフィルターはデンソーの型式（DCC/DCP）を互換品番として採用し、同じ行の純正品番があれば純正レコードとして分けた。
- バッテリーは GSユアサの商品紹介ページで「適合型式」として示された GSユアサ品番を採用した。新車搭載バッテリーの表記は `notes` に残した。
- オイルフィルターは純正品番と、適合表に載っているデンソー SF-1 / MF-1 の品番を採用した。デンソー欄が「－」の行は純正品番だけを載せ、`notes` にその旨を書いた。
