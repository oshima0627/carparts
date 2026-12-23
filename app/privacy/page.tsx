import type { Metadata } from "next";
import Link from "next/link";
import site from "@/content/site.json";
import { a8Enabled, affiliateEnabled, moshimoEnabled } from "@/lib/affiliate";

const title = "プライバシーポリシー";
const description = "「車パーツ適合帳」におけるアクセス解析・広告・個人情報の取り扱い、およびPR・アフィリエイト表記について。";
export const metadata: Metadata = { title, description, alternates: { canonical: "/privacy/" }, openGraph: { title, description, url: "/privacy/" } };

export default function Privacy() {
  return (
    <article className="space-y-5 text-sm leading-relaxed">
      <nav aria-label="パンくず" className="text-xs text-slate-500"><Link href="/" className="underline">{site.name}</Link> ＞ プライバシーポリシー</nav>
      <h1 className="text-2xl font-extrabold">{title}</h1>
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold">アクセス解析について</h2>
        <p className="mt-1">当サイトは、アクセス状況を把握するために Cloudflare Web Analytics を利用できる構成です。計測トークンが未設定のあいだは、計測タグを出力しません。</p>
        <p className="mt-1">Cloudflare Web Analytics は、Cookie を使用せず、個人を識別する情報を収集しません。取得するのは、ページの表示回数・参照元・おおまかな地域・利用ブラウザといった統計情報です。</p>
        <p className="mt-1">詳細は <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="text-brand underline">Cloudflare のプライバシーポリシー</a> をご確認ください。</p>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold">広告・PR・アフィリエイト表記</h2>
        <p className="mt-1">当サイトは、Amazonアソシエイト・プログラム（Amazon.co.jp を宣伝しリンクすることによってサイトが紹介料を獲得できる手段を提供することを目的に設定されたアフィリエイトプログラム）を利用できる構成にしています。</p>
        {affiliateEnabled ? (
          <p className="mt-1">当サイトは Amazonアソシエイト・プログラムに参加しており、部品番号での Amazon 検索リンクを掲載しています。{site.affiliateDisclosure}</p>
        ) : (
          <p className="mt-1">現在、Amazon への検索リンクにはアソシエイトのトラッキングIDを付けていません。Amazonアソシエイトの利用を開始した時点で、このページとフッターに開示文言を表示します。</p>
        )}
        {(moshimoEnabled || a8Enabled) && (
          <p className="mt-1">
            当サイトは、
            {moshimoEnabled && "もしもアフィリエイト（楽天市場・Yahoo!ショッピング・Carclub など）"}
            {moshimoEnabled && a8Enabled && "および"}
            {a8Enabled && "A8.net（HID屋 など）"}
            のアフィリエイトプログラムにも参加しており、部品番号での楽天市場・Yahoo!ショッピングの検索リンクや、カー用品ショップへの広告リンクを掲載しています。これらは広告（PR）です。
          </p>
        )}
        <p className="mt-1">広告リンクを含むページには、その旨を表示します。リンク先で購入があった場合に、当サイトの運営者が紹介料を受け取ることがあります。</p>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold">広告配信と Cookie について</h2>
        <p className="mt-1">アフィリエイトサービスを利用する場合、リンクのクリックやその後の購入を計測するために、各サービスの提供事業者やリンク先の販売事業者が、利用者のブラウザに Cookie 等を設定したり、アクセス情報を取得したりすることがあります。当サイトが、これらから利用者個人を特定する情報を受け取ることはありません。</p>
        <p className="mt-1">Cookie を無効にする設定は、お使いのブラウザから行えます。</p>
        <p className="mt-1">Amazon での情報の取り扱いは <a href="https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=201909010" target="_blank" rel="noopener noreferrer" className="text-brand underline">Amazon.co.jp のプライバシー規約</a> をご確認ください。</p>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold">当サイトが収集しない情報</h2>
        <p className="mt-1">当サイトは静的なウェブページのみで構成されており、会員登録、お問い合わせフォーム、コメント欄を設けていません。そのため、当サイトが利用者から個人情報を直接受け取ることはありません。型式の絞り込みはブラウザ内だけで行い、入力した内容をサーバーへ送りません。</p>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold">外部リンク・著作権について</h2>
        <p className="mt-1">当サイトはメーカー公式サイトなどへのリンクを含みます。リンク先の情報については、各サイトの規約とプライバシーポリシーが適用されます。掲載する適合情報は、各メーカーが公表している情報を出典を明記したうえで引用します。</p>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold">改定</h2>
        <p className="mt-1">本ポリシーの内容は、必要に応じて予告なく変更することがあります。</p>
      </section>
    </article>
  );
}
