import Link from "next/link";
import { DbBanner } from "@/components/db-banner";
import { syncMaude } from "@/lib/maude";
import { syncSwissmedic } from "@/lib/swissmedic";
import { prisma } from "@/lib/prisma";
import { readDb } from "@/lib/db";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Vigilanz" };

const sources = ["MAUDE", "BFARM", "MHRA", "EUDAMED", "SWISSMEDIC"];

async function loadReports(source: string, q: string) {
  return prisma.vigilanceReport.findMany({
    where: {
      ...(source ? { source } : {}),
      ...(q
        ? {
            OR: [
              { title: { contains: q, mode: "insensitive" } },
              { deviceName: { contains: q, mode: "insensitive" } },
              { manufacturer: { contains: q, mode: "insensitive" } },
              { summary: { contains: q, mode: "insensitive" } },
              { externalId: { contains: q, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: [{ reportDate: "desc" }, { title: "asc" }],
  });
}

export default async function VigilancePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; source?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const source = sources.includes(params.source ?? "") ? (params.source as string) : "";
  const live = (
    await Promise.all([
      !source || source === "MAUDE" ? syncMaude(q || "infusion pump") : null,
      !source || source === "SWISSMEDIC" ? syncSwissmedic() : null,
    ])
  ).filter((item) => item !== null);
  const { data, error } = await readDb(() => loadReports(source, q));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Vigilanz</h1>
        <p className="mt-1 max-w-3xl text-slate-500">
          MAUDE kommt live von openFDA, Swissmedic aus der öffentlichen FSCA-Liste. BfArM, MHRA und der EUDAMED-Rahmen
          sind gesät. Neue Treffer werden gespeichert und lösen einen Hinweis aus.
        </p>
      </div>

      {live.map((item) => (
        <p
          key={item.message}
          className={`rounded-lg border px-4 py-3 text-sm ${item.ok ? "border-teal-100 bg-teal-50 text-teal-900" : "border-amber-200 bg-amber-50 text-amber-950"}`}
        >
          {item.message}
        </p>
      ))}
      <DbBanner message={error} />

      <form action="/vigilance" className="flex flex-wrap gap-2">
        <label htmlFor="vigilance-q" className="sr-only">
          Suche
        </label>
        <input
          id="vigilance-q"
          name="q"
          defaultValue={q}
          placeholder="ELUVIA, Infusionspumpe, Berichtsnummer…"
          className="min-w-64 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-teal-600/30 focus:ring-2"
        />
        <label htmlFor="vigilance-source" className="sr-only">
          Quelle
        </label>
        <select id="vigilance-source" name="source" defaultValue={source} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
          <option value="">Alle Quellen</option>
          {sources.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
          Filtern
        </button>
      </form>

      <ul className="divide-y rounded-xl border bg-white">
        {(data ?? []).map((report) => (
          <li key={report.id} className="px-5 py-4">
            <p className="text-xs text-teal-700">
              {report.source} · {report.externalId} · {report.jurisdiction} · {report.severity}
            </p>
            <Link href={`/vigilance/${report.id}`} className="font-medium hover:underline">
              {report.title}
            </Link>
            <p className="text-sm text-slate-500">
              {report.deviceName}
              {report.manufacturer ? ` · ${report.manufacturer}` : ""} · {formatDate(report.reportDate)}
            </p>
          </li>
        ))}
        {(data?.length ?? 0) === 0 && <li className="px-5 py-8 text-sm text-slate-500">Keine Meldungen für diesen Filter.</li>}
      </ul>
    </div>
  );
}
