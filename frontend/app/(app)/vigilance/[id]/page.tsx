import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Vigilanzmeldung" };

export default async function VigilanceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const report = await prisma.vigilanceReport.findUnique({ where: { id } }).catch(() => null);
  if (!report) notFound();

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Link href="/vigilance" className="text-sm text-teal-700 hover:underline">
        Zurück zur Liste
      </Link>
      <div>
        <p className="text-xs text-teal-700">
          {report.source} · {report.externalId} · {report.jurisdiction}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{report.title}</h1>
      </div>
      <dl className="grid gap-4 rounded-xl border bg-white p-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-slate-400">Produkt</dt>
          <dd>{report.deviceName}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-400">Hersteller</dt>
          <dd>{report.manufacturer || "—"}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-400">Ereignis</dt>
          <dd>
            {report.eventType} · {report.severity}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-400">Datum</dt>
          <dd>{formatDate(report.reportDate)}</dd>
        </div>
      </dl>
      <p className="whitespace-pre-wrap leading-7 text-slate-700">{report.summary}</p>
      <a href={report.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex text-sm font-medium text-teal-700 hover:underline">
        Amtliche Quelle öffnen
      </a>
    </article>
  );
}
