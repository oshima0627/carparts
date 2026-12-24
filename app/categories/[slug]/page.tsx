import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SearchBox from "@/components/SearchBox";
import PartCard from "@/components/PartCard";
import DealHighlight from "@/components/DealHighlight";
import ShopHighlight from "@/components/ShopHighlight";
import JsonLd from "@/components/JsonLd";
import { categories, categoryBySlug, recordsOfCategory, site, vehicleOf, vehiclesWithData } from "@/lib/data";
import { indexed } from "@/lib/indexed";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = categoryBySlug(slug);
  if (!c) return {};
  const empty = recordsOfCategory(slug).length === 0;
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: "/categories/" + slug + "/" },
    openGraph: { title: c.title, description: c.description, url: "/categories/" + slug + "/" },
    robots: empty ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = categoryBySlug(slug);
  if (!c) notFound();
  const records = recordsOfCategory(slug);
  const vs = vehiclesWithData().filter((v) => records.some((r) => vehicleOf(r)?.slug === v.slug));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: site.origin + "/" },
      { "@type": "ListItem", position: 2, name: c.name, item: site.origin + "/categories/" + slug + "/" },
    ],
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <nav aria-label="パンくず" className="mb-3 text-xs text-slate-500"><Link href="/" className="underline">{site.name}</Link> ＞ {c.name}</nav>
      <h1 className="text-2xl font-extrabold">{c.title}</h1>
      <p className="mt-2 text-sm text-slate-700">{c.description}</p>

      {records.length === 0 ? (
        <p className="mt-6 rounded-xl bg-white p-4 text-sm">このカテゴリは、公式適合表で確認できたデータを準備中です。</p>
      ) : (
        <>
          <div className="mt-5 rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-4">
            <SearchBox items={indexed(records)} categories={[]} initialCategory="" />
          </div>

          {vs.length > 0 && (
            <section className="mt-6">
              <h2 className="text-lg font-bold">車種から探す</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {vs.map((v) => (
                  <li key={v.slug}><Link href={"/vehicles/" + v.slug + "/"} className="inline-flex min-h-10 items-center rounded-full border border-brand/30 bg-white px-3 py-1.5 text-sm font-semibold text-brand">{v.model}</Link></li>
                ))}
              </ul>
            </section>
          )}

          {(slug === "oil-filter" || slug === "ac-filter") && records.length > 5 && <ShopHighlight shop="carclub" />}
          {slug === "brake-pad" && records.length > 5 && <ShopHighlight shop="autoway" />}

          <section className="mt-6">
            <h2 className="text-lg font-bold">{c.name}の適合一覧（{records.length} 件）</h2>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              {records.map((r, i) => (
                <div key={r.id} className="contents">
                  <PartCard record={r} />
                  {i === 3 && records.length > 5 && (
                    <div className="md:col-span-2">
                      <DealHighlight heading={c.name + "を型番で探す"} body="カードの型番をコピーして検索し、商品ページの適合表記と入数を確認してから選んでください。" query={c.name} cta={"Amazonで" + c.name + "を見る"} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
          <ShopHighlight shop={slug === "wiper" || slug === "battery" ? "carclub" : "hidya"} />
        </>
      )}
    </>
  );
}
