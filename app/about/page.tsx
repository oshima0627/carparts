import type { Metadata } from "next";
import Link from "next/link";
import site from "@/content/site.json";
import { allRecords } from "@/lib/data";

const title = "運営方針・データ検証ポリシー";
const description = "車パーツ適合帳の運営者と、適合データをメーカー公式の一次情報だけで検証する方針について。";
export const metadata: Metadata = { title, description, alternates: { canonical: "/about/" }, openGraph: { title, description, url: "/about/" } };

export default function About() {
  return (
    <article className="space-y-5">
      <nav aria-label="パンくず" className="text-xs text-slate-500"><Link href="/" className="underline">{site.name}</Link> ＞ 運営方針</nav>
      <h1 className="text-2xl font-extrabold">{title}</h1>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed">
        <h2 className="text-lg font-bold">サイトについて</h2>
        <p className="mt-1">{site.name}は、車種・型式・年式から、適合する車用消耗品（オイルフィルター、ワイパー、エアコンフィルター、バッテリー、ブレーキパッド）を逆引きできるサイトです。現在 {allRecords.length} 件の適合データを掲載しています。</p>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed">
        <h2 className="text-lg font-bold">データ検証ポリシー</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>部品メーカーや車両メーカーが公開している公式の適合表・カタログ・適合検索だけを出典にします。</li>
          <li>通販サイトの商品説明、個人のブログ、まとめサイトは出典にしません。</li>
          <li>公式情報で直接確認できなかった型番・適合は掲載しません。推測や記憶で補いません。</li>
          <li>各カードに出典リンクと確認日を表示します。</li>
          <li>公式情報に条件や注意書きがある場合は、「条件付き」として備考に記載します。</li>
          <li>価格・在庫は変動するため掲載しません。</li>
        </ul>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed">
        <h2 className="text-lg font-bold">ご利用上の注意</h2>
        <p className="mt-1">同じ型式でも、年式・グレード・仕様・過去の部品交換によって適合が異なることがあります。購入・取付の前に、必ず現品やメーカー公式情報でご確認ください。ブレーキなどの保安部品の交換は、整備工場など専門業者にご相談ください。</p>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed">
        <h2 className="text-lg font-bold">運営者</h2>
        <p className="mt-1">運営者：{site.author}（Nexeed Lab）</p>
        <p>公式サイト：<a href="https://nexeed-lab.com/" target="_blank" rel="noopener noreferrer" className="text-brand underline">https://nexeed-lab.com/</a></p>
      </section>
    </article>
  );
}
