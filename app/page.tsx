import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import DealHighlight from "@/components/DealHighlight";
import ShopHighlight from "@/components/ShopHighlight";
import { AD_REL, moshimoEnabled, rakutenUrlFor, yahooUrlFor } from "@/lib/affiliate";
import JsonLd from "@/components/JsonLd";
import { allRecords, categories, recordsOfCategory, site, vehicles, vehiclesWithData, recordsOfVehicle } from "@/lib/data";
import { indexed } from "@/lib/indexed";

export default function Home() {
  const popular = site.popularVehicles.map((s) => vehicles.find((v) => v.slug === s)!).filter((v) => v && recordsOfVehicle(v.slug).length > 0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.origin + "/",
    description: site.description,
    inLanguage: "ja",
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-5 text-white shadow sm:p-8">
        <h1 className="text-2xl font-extrabold sm:text-3xl">{site.name}</h1>
        <p className="mt-1 text-sm text-sky-100 sm:text-base">{site.tagline}。メーカー公式の適合表で確認できた品番だけを掲載しています。</p>
        <div className="mt-5">
          <SearchBox items={indexed()} categories={categories.map((c) => ({ slug: c.slug, name: c.name }))} />
        </div>
      </section>

      <section className="mt-8" aria-labelledby="cat-heading">
        <h2 id="cat-heading" className="text-xl font-bold">カテゴリから探す</h2>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {categories.map((c) => {
            const n = recordsOfCategory(c.slug).length;
            return (
              <li key={c.slug}>
                <Link href={"/categories/" + c.slug + "/"} className="flex min-h-28 flex-col items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm active:bg-slate-50">
                  <span className="text-3xl" aria-hidden="true">{c.icon}</span>
                  <span className="font-bold">{c.name}</span>
                  <span className="text-xs text-slate-500">{n > 0 ? n + " 件" : "準備中"}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <DealHighlight heading="消耗品はまとめて交換すると手間が減る" body="オイルフィルターとエンジンオイル、ワイパーのブレードと替えゴムなど、同時に交換することが多い部品があります。型番を確認してから探しましょう。" query="車 メンテナンス 消耗品" cta="Amazonでカー用品を見る" />

      <section aria-labelledby="popular-heading">
        <h2 id="popular-heading" className="text-xl font-bold">人気車種から探す</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {popular.map((v) => (
            <li key={v.slug}>
              <Link href={"/vehicles/" + v.slug + "/"} className="inline-flex min-h-11 items-center rounded-full border border-brand/30 bg-white px-4 py-2 font-semibold text-brand shadow-sm">
                {v.maker} {v.model}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-slate-600">
          ほかの車種も{" "}
          {vehiclesWithData().length} 車種を掲載しています。型式がわからないときは<Link href="/guide/shaken/" className="text-brand underline">車検証での確認方法</Link>をご覧ください。
        </p>
      </section>

      <ShopHighlight shop="hidya" />

      {moshimoEnabled && (
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700" aria-labelledby="shop-search-heading">
          <h2 id="shop-search-heading" className="text-base font-bold text-slate-900">
            品番で通販サイトを探す <span className="ml-1 rounded-md border border-slate-400 px-1.5 py-0.5 text-xs font-bold text-slate-700">PR</span>
          </h2>
          <p className="mt-1">各適合パーツカードの「楽天で探す」「Yahoo!で探す」から、その品番で楽天市場・Yahoo!ショッピングの検索結果を開けます。下のボタンはカー用品全般の検索です。</p>
          <div className="mt-3 grid w-full min-w-0 grid-cols-2 gap-2">
            <a href={rakutenUrlFor("カー用品")} target="_blank" rel={AD_REL} className="flex min-h-11 min-w-0 items-center justify-center rounded-xl border-2 border-rakuten bg-white px-2 py-2 text-center text-sm font-bold text-rakuten active:bg-rose-50">楽天市場で探す</a>
            <a href={yahooUrlFor("カー用品")} target="_blank" rel={AD_REL} className="flex min-h-11 min-w-0 items-center justify-center rounded-xl border-2 border-yahoo bg-white px-2 py-2 text-center text-sm font-bold text-yahoo active:bg-rose-50">Yahoo!で探す</a>
          </div>
        </section>
      )}

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
        <h2 className="text-base font-bold text-slate-900">掲載データの方針</h2>
        <p className="mt-1">現在 {allRecords.length} 件の適合データを掲載しています。すべて部品メーカー公式の適合表・カタログ・適合検索で直接確認した内容で、各カードに出典と確認日を表示しています。推測や記憶による型番は掲載しません。</p>
      </section>

      <ShopHighlight shop="carclub" />
    </>
  );
}
