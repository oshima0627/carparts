import { AD_REL, affiliateEnabled } from "@/lib/affiliate";
import site from "@/content/site.json";

/**
 * 「お得ハイライト」枠。連続配置せず、コンテンツの間に分散して置く。
 * 価格・割引率・在庫は書かない。Amazonアソシエイト有効時のみ Amazon への CTA を出す。
 */
export default function DealHighlight({ heading, body, query, cta }: { heading: string; body: string; query: string; cta: string }) {
  const href = "https://www.amazon.co.jp/s?k=" + encodeURIComponent(query) + (affiliateEnabled ? "&tag=" + encodeURIComponent(site.associateTag) : "");
  return (
    <aside className="my-6 w-full rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-100 p-4 shadow-sm" aria-label="お得ハイライト">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-block rounded-md border border-slate-400 bg-white px-2 py-0.5 text-xs font-bold text-slate-700">PR</span>
        <p className="inline-block rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-amber-950">お得ハイライト</p>
      </div>
      <h2 className="mt-2 text-lg font-bold text-slate-900">{heading}</h2>
      <p className="mt-1 text-sm text-slate-700">{body}</p>
      {affiliateEnabled ? (
        <a href={href} target="_blank" rel={AD_REL} className="mt-3 flex min-h-12 w-full items-center justify-center rounded-xl bg-amazon px-4 py-3 text-base font-bold text-slate-900 shadow">
          {cta}
        </a>
      ) : (
        <p className="mt-3 text-xs text-slate-500">Amazonアソシエイトの設定後に、ここへ商品検索へのボタンを表示します。</p>
      )}
    </aside>
  );
}
