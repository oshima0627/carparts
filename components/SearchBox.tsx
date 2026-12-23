"use client";
import { useMemo, useState } from "react";
import PartCard from "./PartCard";
import DealHighlight from "./DealHighlight";
import ShopHighlight from "./ShopHighlight";
import type { RecordItem } from "@/lib/data";
import { buildDoc, matchesQuery, type SearchDoc } from "@/lib/search";

export interface IndexedRecord { record: RecordItem; vehicleSlug: string; vehicleAliases: string[] }

export default function SearchBox({ items, categories, initialCategory = "" }: { items: IndexedRecord[]; categories: { slug: string; name: string }[]; initialCategory?: string }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(initialCategory);
  const docs = useMemo(() => {
    const m = new Map<string, SearchDoc>();
    for (const it of items) {
      const d = buildDoc(it.record, it.vehicleSlug);
      d.haystack += " " + it.vehicleAliases.map((a) => a.normalize("NFKC").toLowerCase().replace(/[\s\-・]/g, "")).join(" ");
      m.set(it.record.id, d);
    }
    return m;
  }, [items]);

  const active = q.trim().length > 0 || cat !== "";
  const results = items.filter((it) => (cat === "" || it.record.category === cat) && matchesQuery(docs.get(it.record.id)!, q));
  const shown = results.slice(0, 60);

  return (
    <section aria-labelledby="search-heading" className="w-full">
      <h2 id="search-heading" className="sr-only">車種・型式で適合パーツを検索</h2>
      <label htmlFor="q" className="mb-2 block text-base font-bold text-white">車種名・型式・部品番号で検索</label>
      <div className="flex w-full gap-2">
        <input
          id="q"
          type="search"
          inputMode="search"
          autoComplete="off"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="例：JF3 / ZVW50 / プリウス / N-BOX"
          className="min-h-14 w-full min-w-0 flex-1 rounded-xl border-2 border-white bg-white px-4 text-lg text-slate-900 shadow placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
        />
        {q && (
          <button type="button" onClick={() => setQ("")} className="min-h-14 shrink-0 rounded-xl bg-white/20 px-3 text-sm font-semibold text-white">クリア</button>
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="カテゴリで絞り込み">
        <button type="button" onClick={() => setCat("")} aria-pressed={cat === ""} className={"min-h-10 rounded-full px-3 py-1.5 text-sm font-semibold " + (cat === "" ? "bg-amber-400 text-amber-950" : "bg-white/15 text-white")}>すべて</button>
        {categories.map((c) => (
          <button key={c.slug} type="button" onClick={() => setCat(c.slug)} aria-pressed={cat === c.slug} className={"min-h-10 rounded-full px-3 py-1.5 text-sm font-semibold " + (cat === c.slug ? "bg-amber-400 text-amber-950" : "bg-white/15 text-white")}>{c.name}</button>
        ))}
      </div>

      {active && (
        <div className="mt-5 rounded-2xl bg-slate-100 p-3 text-slate-800 sm:p-4" aria-live="polite">
          <p className="mb-3 text-sm font-semibold">{results.length} 件見つかりました{results.length > shown.length ? "（先頭 " + shown.length + " 件を表示）" : ""}</p>
          {results.length === 0 && (
            <p className="rounded-xl bg-white p-4 text-sm">該当するデータはまだありません。型式は車検証の「型式」欄で確認できます。公式適合表で確認できたデータだけを掲載しているため、未掲載の車種があります。</p>
          )}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {shown.map((it, i) => (
              <div key={it.record.id} className="contents">
                <PartCard record={it.record} />
                {i === 5 && shown.length > 6 && (
                  <div className="md:col-span-2">
                    <DealHighlight heading="交換に必要な消耗品をまとめて探す" body="型番をコピーして、Amazonの検索結果で適合表記と入数を確認してから購入してください。" query={shown[0].record.part.partNumber} cta="Amazonで関連商品を見る" />
                  </div>
                )}
              </div>
            ))}
          </div>
          {shown.length > 8 && <ShopHighlight shop="carclub" />}
        </div>
      )}
    </section>
  );
}
