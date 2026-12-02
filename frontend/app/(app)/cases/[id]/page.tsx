import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Entscheidung" };

export default async function CaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entry = await prisma.caseLaw.findUnique({ where: { id } }).catch(() => null);
  if (!entry) notFound();

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Link href="/cases" className="text-sm text-teal-700 hover:underline">
        Zurück zur Liste
      </Link>
      <div>
        <p className="text-xs text-teal-700">
          {entry.court} · {entry.relevance}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{entry.title}</h1>
        <p className="mt-2 text-sm text-slate-500">
          {entry.citation} · {formatDate(entry.date)}
        </p>
      </div>
      {entry.parties ? <p className="text-sm text-slate-600">{entry.parties}</p> : null}
      <p className="whitespace-pre-wrap leading-7 text-slate-700">{entry.summary}</p>
      <a href={entry.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex text-sm font-medium text-teal-700 hover:underline">
        Amtliche Fundstelle öffnen
      </a>
    </article>
  );
}
