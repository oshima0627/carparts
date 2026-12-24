import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PartCard from "@/components/PartCard";
import DealHighlight from "@/components/DealHighlight";
import ShopHighlight from "@/components/ShopHighlight";
import JsonLd from "@/components/JsonLd";
import { categories, recordsOfVehicle, site, vehicles, vehiclesWithData } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return vehiclesWithData().map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = vehicles.find((x) => x.slug === slug);
  if (!v) return {};
  const title = v.maker + " " + v.model + "の適合パーツ一覧（オイルフィルター・ワイパー・フィルター・バッテリー）";
  const description = v.maker + " " + v.model + "の型式・年式ごとに、公式適合表で確認できた消耗品の品番をまとめています。";
  return { title, description, alternates: { canonical: "/vehicles/" + slug + "/" }, openGraph: { title, description, url: "/vehicles/" + slug + "/" } };
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = vehicles.find((x) => x.slug === slug);
  if (!v) notFound();
  const records = recordsOfVehicle(slug);
  const codes = [...new Set(records.map((r) => r.vehicle.modelCode))];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: site.origin + "/" },
      { "@type": "ListItem", position: 2, name: v.maker + " " + v.model, item: site.origin + "/vehicles/" + slug + "/" },
    ],
  };
  const groups = categories.map((c) => ({ c, rows: records.filter((r) => r.category === c.slug) })).filter((g) => g.rows.length > 0);
  return (
    <>
      <JsonLd data={jsonLd} />
      <nav aria-label="パンくず" className="mb-3 text-xs text-slate-500"><Link href="/" className="underline">{site.name}</Link> ＞ {v.maker} {v.model}</nav>
      <h1 className="text-2xl font-extrabold">{v.maker} {v.model}の適合パーツ</h1>
      <p className="mt-2 text-sm text-slate-700">掲載している型式：<span className="break-anywhere font-mono">{codes.join("、")}</span></p>
      <p className="mt-1 text-sm text-slate-600">同じ車種でも型式・年式・グレードで適合が変わります。車検証の型式と照らし合わせてください（<Link href="/guide/shaken/" className="text-brand underline">確認方法</Link>）。</p>

      {/* オートウェイ枠：カテゴリが2つ以下の車種は本文冒頭の説明の後に置く（末尾は HID屋 枠） */}
      {groups.length <= 2 && <ShopHighlight shop="autoway" />}

      {(groups.length === 3 || groups.length === 4) && <ShopHighlight shop="carclub" />}
      {groups.map(({ c, rows }, gi) => (
        <section key={c.slug} className="mt-7">
          <h2 className="text-xl font-bold"><Link href={"/categories/" + c.slug + "/"} className="hover:underline">{c.name}</Link>（{rows.length} 件）</h2>
          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
            {rows.map((r) => <PartCard key={r.id} record={r} />)}
          </div>
          {/* オートウェイ枠：カテゴリ3つの車種は最初のカテゴリの後（Carclub 枠と Amazon 枠の間）に置く */}
          {gi === 0 && groups.length === 3 && <ShopHighlight shop="autoway" />}
          {gi === 0 && groups.length === 2 && (
            <ShopHighlight shop="hidya" />
          )}
          {gi === 3 && groups.length > 4 && <ShopHighlight shop="carclub" />}
          {/* オートウェイ枠：カテゴリ4つ以上の車種は3つ目のカテゴリの後（Amazon 枠と次の PR 枠の間）に置く */}
          {gi === 2 && groups.length > 3 && <ShopHighlight shop="autoway" />}
          {gi === 1 && groups.length > 2 && (
            <DealHighlight heading={v.model + "の消耗品をまとめて確認"} body="オイル交換やワイパー交換の時期に合わせて、必要な部品の型番を控えておくと探しやすくなります。" query={v.model + " 消耗品"} cta={"Amazonで" + v.model + "の関連商品を見る"} />
          )}
        </section>
      ))}
      {groups.length > 2 && <ShopHighlight shop="hidya" />}
      {groups.length === 1 && <ShopHighlight shop="hidya" />}
      {groups.length === 2 && <ShopHighlight shop="carclub" />}
    </>
  );
}
