import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-10 text-center">
      <h1 className="text-2xl font-bold">ページが見つかりません</h1>
      <p className="mt-2 text-slate-600">URLが変わったか、削除された可能性があります。</p>
      <Link href="/" className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-brand px-6 font-bold text-white">トップで車種・型式を検索する</Link>
    </div>
  );
}
