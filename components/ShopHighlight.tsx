import { AD_REL, a8Enabled, autoway, carclub, hidya, moshimoEnabled } from "@/lib/affiliate";

type Shop = "hidya" | "carclub" | "autoway";

const COPY: Record<Shop, { label: string; heading: string; body: string; points?: string[]; cta: string }> = {
  hidya: {
    label: "HID屋（車のLED・HIDライト専門店）",
    heading: "車のライトをLED・HIDに替えるなら",
    body: "ヘッドライト・フォグランプなどのLED・HIDバルブは、HID屋の車種別の適合情報で自分の車に合うかを確かめてから選びましょう。",
    cta: "HID屋でLED・HIDライトを見る",
  },
  carclub: {
    label: "Carclub（カー用品ネットショップ）",
    heading: "カー用品をまとめてそろえるなら",
    body: "オイル・ワイパー・フィルターなどのメンテナンス用品は、Carclub のカー用品ネットショップでも品番を照らし合わせて探せます。",
    cta: "Carclubでカー用品を見る",
  },
  autoway: {
    label: "オートウェイ（タイヤ通販）",
    heading: "車検や季節のタイヤ交換でタイヤを探すなら",
    body: "ブレーキまわりの整備や車検のついでにタイヤも見直すなら、オートウェイのタイヤ通販で比べてみましょう。",
    points: [
      "国産・輸入タイヤをサイズや車種から比較できる",
      "車検や季節のタイヤ交換時のコストを抑えやすい",
      "全国の提携取付店への直送に対応",
    ],
    cta: "オートウェイでタイヤを探す",
  },
};

const STYLE: Record<Shop, string> = {
  hidya: "border-sky-300 bg-gradient-to-br from-sky-50 to-indigo-100",
  carclub: "border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-100",
  autoway: "border-rose-300 bg-gradient-to-br from-rose-50 to-orange-100",
};

/**
 * カー用品ショップの「お得ハイライト」PR枠。PRバッジを明示する。
 * 既存の Amazon 向け DealHighlight とは別の位置に置き、PR枠同士を連続させない。
 * 価格・割引率・在庫・販売本数などの変動する数値は書かない。
 */
export default function ShopHighlight({ shop }: { shop: Shop }) {
  const enabled = shop === "carclub" ? moshimoEnabled : a8Enabled;
  if (!enabled) return null;
  const c = COPY[shop];
  const href = shop === "hidya" ? hidya.url : shop === "autoway" ? autoway.url : carclub.url;
  const pixel = shop === "hidya" ? hidya.pixel : shop === "autoway" ? autoway.pixel : null;
  return (
    <aside
      className={"my-6 w-full rounded-2xl border-2 p-4 shadow-sm " + STYLE[shop]}
      aria-label={"PR：" + c.label}
      data-pr-shop={shop}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-block rounded-md border border-slate-400 bg-white px-2 py-0.5 text-xs font-bold text-slate-700">PR</span>
        <span className="inline-block rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-amber-950">お得ハイライト</span>
        <span className="text-xs font-semibold text-slate-600">{c.label}</span>
      </div>
      <h2 className="mt-2 text-lg font-bold text-slate-900">{c.heading}</h2>
      <p className="mt-1 text-sm text-slate-700">{c.body}</p>
      {c.points && (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          {c.points.map((p) => <li key={p}>{p}</li>)}
        </ul>
      )}
      <a
        href={href}
        target="_blank"
        rel={AD_REL}
        className="mt-3 flex min-h-12 w-full items-center justify-center rounded-xl bg-brand px-4 py-3 text-center text-base font-bold text-white shadow active:brightness-95"
      >
        {c.cta}
      </a>
      {pixel && (
        // A8.net の計測用ピクセル
        // eslint-disable-next-line @next/next/no-img-element
        <img src={pixel} alt="" width={1} height={1} className="inline-block h-px w-px border-0" />
      )}
    </aside>
  );
}
