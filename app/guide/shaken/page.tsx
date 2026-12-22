import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import site from "@/content/site.json";

const title = "車検証で型式・初度登録年月を確認する方法";
const description = "適合パーツを調べるために必要な「型式」と「初度登録年月」を、車検証（自動車検査証）や電子車検証で確認する手順を説明します。";

export const metadata: Metadata = { title, description, alternates: { canonical: "/guide/shaken/" }, openGraph: { title, description, url: "/guide/shaken/" } };

export default function ShakenGuide() {
  const faq = [
    { q: "型式はどこに書いてありますか？", a: "車検証の「型式」欄に記載されています。電子車検証の場合は、券面の記載事項と、車検証閲覧アプリで確認できるICタグ内の情報を合わせて確認してください。" },
    { q: "「DBA-ZVW50」のような先頭の記号は必要ですか？", a: "先頭の英字（DBA、DAA、6AA など）は排出ガス規制の識別記号です。当サイトの検索では、この記号を付けたままでも外しても型式部分で照合できるようにしています。" },
    { q: "年式はどう確認しますか？", a: "車検証の「初度登録年月」（軽自動車は「初度検査年月」）を確認してください。同じ型式でも年式によって適合部品が変わることがあります。" },
  ];
  return (
    <article className="prose-like space-y-5">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) }} />
      <nav aria-label="パンくず" className="text-xs text-slate-500"><Link href="/" className="underline">{site.name}</Link> ＞ 型式の確認方法</nav>
      <h1 className="text-2xl font-extrabold">{title}</h1>
      <p className="text-sm leading-relaxed text-slate-700">適合パーツは、車種名だけでなく「型式」と「年式」で分かれることがあります。どちらも車検証（自動車検査証）で確認できます。</p>

      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold">1. 車検証を用意する</h2>
        <p className="mt-1 text-sm leading-relaxed">車検証は通常、車内に備え付けられています。2023年1月以降に交付された電子車検証はICタグ付きのカード型です。券面に載っていない情報は、国土交通省が提供する車検証閲覧アプリで読み取れます。</p>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold">2. 「型式」欄を見る</h2>
        <p className="mt-1 text-sm leading-relaxed">「型式」欄には、たとえば「DBA-ZVW50」「6BA-JF3」のように記載されています。当サイトの検索窓に型式（例：ZVW50、JF3）を入力すると、該当する適合データに絞り込めます。</p>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold">3. 「初度登録年月」を見る</h2>
        <p className="mt-1 text-sm leading-relaxed">「初度登録年月」（軽自動車は「初度検査年月」）が年式の目安です。各カードの「年式」欄と照らし合わせてください。</p>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold">4. グレード・仕様も確かめる</h2>
        <p className="mt-1 text-sm leading-relaxed">エンジン、駆動方式（2WD/4WD）、ハイブリッドかどうか、寒冷地仕様、グレードによって適合が変わる部品があります。カードの「エンジン」「グレード等」「備考」欄を確認し、判断できない場合は販売店や整備工場に確認してください。</p>
      </section>

      <section>
        <h2 className="text-lg font-bold">よくある質問</h2>
        <dl className="mt-2 space-y-3">
          {faq.map((x) => (
            <div key={x.q} className="rounded-xl bg-white p-4">
              <dt className="font-semibold">Q. {x.q}</dt>
              <dd className="mt-1 text-sm text-slate-700">A. {x.a}</dd>
            </div>
          ))}
        </dl>
      </section>
      <p className="text-sm">参考：<a href="https://www.denshishakensho-portal.mlit.go.jp/" target="_blank" rel="noopener noreferrer" className="text-brand underline">電子車検証 特設サイト（国土交通省）</a></p>
      <Link href="/" className="inline-flex min-h-12 items-center rounded-xl bg-brand px-6 font-bold text-white">トップで型式を検索する</Link>
    </article>
  );
}
