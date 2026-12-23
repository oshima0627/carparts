import Link from "next/link";
import CopyButton from "./CopyButton";
import { FIT_LABEL, categoryBySlug, vehicleOf, type RecordItem } from "@/lib/data";
import { AD_REL, amazonUrlFor, moshimoEnabled, rakutenUrlFor, yahooUrlFor } from "@/lib/affiliate";

const FIT_STYLE: Record<RecordItem["fit"], string> = {
  compatible: "bg-emerald-100 text-emerald-800 border-emerald-300",
  "not-compatible": "bg-rose-100 text-rose-800 border-rose-300",
  conditional: "bg-amber-100 text-amber-900 border-amber-300",
};

export default function PartCard({ record, showVehicle = true }: { record: RecordItem; showVehicle?: boolean }) {
  const cat = categoryBySlug(record.category);
  const v = vehicleOf(record);
  const genuine = record.part.kind === "genuine";
  return (
    <article className="flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" data-record-id={record.id}>
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className={"rounded-full border px-2.5 py-1 " + (genuine ? "border-slate-400 bg-slate-800 text-white" : "border-sky-300 bg-sky-100 text-sky-900")}>
          {genuine ? "純正" : "互換"}
        </span>
        <span className={"rounded-full border px-2.5 py-1 " + FIT_STYLE[record.fit]}>{FIT_LABEL[record.fit]}</span>
        {record.part.position && (
          <span className="rounded-full border border-violet-300 bg-violet-100 px-2.5 py-1 text-violet-900">{record.part.position}</span>
        )}
        {cat && <span className="ml-auto text-slate-500">{cat.name}</span>}
      </div>

      {showVehicle && (
        <p className="break-anywhere text-sm text-slate-700">
          {v ? (
            <Link href={"/vehicles/" + v.slug + "/"} className="font-semibold text-brand underline-offset-2 hover:underline">
              {record.vehicle.maker} {record.vehicle.model}
            </Link>
          ) : (
            <span className="font-semibold">{record.vehicle.maker} {record.vehicle.model}</span>
          )}
          <span className="ml-2 font-mono">{record.vehicle.modelCode}</span>
        </p>
      )}

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-3">
        <div className="min-w-0">
          <p className="text-xs text-slate-500">{record.part.maker}{record.part.name ? "｜" + record.part.name : ""}</p>
          <p className="break-anywhere font-mono text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">{record.part.partNumber}</p>
        </div>
        <CopyButton text={record.part.partNumber} />
      </div>

      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
        <dt className="text-slate-500">年式</dt>
        <dd className="break-anywhere">{record.vehicle.yearRange}</dd>
        {record.vehicle.engine && (<><dt className="text-slate-500">エンジン</dt><dd className="break-anywhere">{record.vehicle.engine}</dd></>)}
        {record.vehicle.gradeNote && (<><dt className="text-slate-500">グレード等</dt><dd className="break-anywhere">{record.vehicle.gradeNote}</dd></>)}
      </dl>

      {record.notes && <p className="break-anywhere rounded-lg bg-amber-50 p-3 text-sm text-amber-950">備考：{record.notes}</p>}

      <a
        href={amazonUrlFor(record.part.partNumber)}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        aria-label={"Amazonで「" + record.part.partNumber + "」を探す"}
        className="flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-xl bg-amazon px-4 py-3 text-base font-bold text-slate-900 shadow active:brightness-95"
      >
        Amazonで探す
      </a>

      {moshimoEnabled && (
        <div className="grid w-full min-w-0 grid-cols-2 gap-2">
          <a
            href={rakutenUrlFor(record.part.partNumber)}
            target="_blank"
            rel={AD_REL}
            aria-label={"楽天市場で「" + record.part.partNumber + "」を探す"}
            className="flex min-h-11 min-w-0 items-center justify-center whitespace-nowrap rounded-xl border-2 border-rakuten bg-white px-1 py-2 text-center text-sm font-bold text-rakuten active:bg-rose-50"
          >
            楽天で探す
          </a>
          <a
            href={yahooUrlFor(record.part.partNumber)}
            target="_blank"
            rel={AD_REL}
            aria-label={"Yahoo!ショッピングで「" + record.part.partNumber + "」を探す"}
            className="flex min-h-11 min-w-0 items-center justify-center whitespace-nowrap rounded-xl border-2 border-yahoo bg-white px-1 py-2 text-center text-sm font-bold text-yahoo active:bg-rose-50"
          >
            Yahoo!で探す
          </a>
        </div>
      )}

      <p className="break-anywhere text-xs text-slate-500">
        出典：
        <a href={record.source.url} target="_blank" rel="noopener noreferrer" className="underline">{record.source.title}</a>
        （確認日 {record.source.verifiedOn}）
      </p>
    </article>
  );
}
