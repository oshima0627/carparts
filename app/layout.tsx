import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import site from "@/content/site.json";
import { categories, recordsOfCategory } from "@/lib/data";
import { affiliateEnabled } from "@/lib/affiliate";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: { default: site.name + "｜" + site.tagline, template: "%s｜" + site.name },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "ja_JP",
    images: [{ url: site.defaultOgImage, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const liveCats = categories.filter((c) => recordsOfCategory(c.slug).length > 0);
  return (
    <html lang="ja">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="flex min-h-screen flex-col">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="text-lg font-extrabold text-brand">{site.name}</Link>
            <nav aria-label="メインメニュー" className="flex flex-wrap justify-end gap-x-3 gap-y-1 text-sm">
              <Link href="/guide/shaken/" className="text-slate-700 hover:underline">型式の確認方法</Link>
              <Link href="/about/" className="text-slate-700 hover:underline">運営方針</Link>
            </nav>
          </div>
        </header>
        {affiliateEnabled && (
          <p className="bg-amber-50 px-4 py-1.5 text-center text-xs text-amber-900">{site.prLabel}</p>
        )}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">{children}</main>
        <footer className="mt-8 border-t border-slate-200 bg-white">
          <div className="mx-auto w-full max-w-5xl space-y-3 px-4 py-6 text-sm text-slate-600">
            <nav aria-label="カテゴリ" className="flex flex-wrap gap-x-4 gap-y-1">
              {liveCats.map((c) => (
                <Link key={c.slug} href={"/categories/" + c.slug + "/"} className="hover:underline">{c.name}</Link>
              ))}
            </nav>
            <nav aria-label="サイト情報" className="flex flex-wrap gap-x-4 gap-y-1">
              {site.nav.map((n) => (
                <Link key={n.path} href={n.path} className="hover:underline">{n.label}</Link>
              ))}
            </nav>
            <p className="text-xs leading-relaxed">
              掲載している適合情報は、各メーカーが公開している公式適合表・カタログをもとに確認したものです。同じ型式でも年式・グレード・仕様・過去の部品交換によって適合が異なる場合があります。購入・取付の前に、必ず車両の型式と現品の品番、メーカー公式情報をご確認ください。ブレーキなど保安部品の交換は整備工場など専門業者にご相談ください。
            </p>
            {affiliateEnabled && <p className="text-xs">{site.affiliateDisclosure}</p>}
            <p className="text-xs">© {site.name}（運営：{site.author}）</p>
          </div>
        </footer>
        {site.webAnalyticsToken && (
          <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: site.webAnalyticsToken })} />
        )}
      </body>
    </html>
  );
}
