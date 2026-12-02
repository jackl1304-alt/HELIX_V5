import Link from "next/link";
import { DbBanner } from "@/components/db-banner";
import { formatDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { readDb } from "@/lib/db";

export const metadata = { title: "Rechtsprechung" };

async function loadCases(q: string) {
  return prisma.caseLaw.findMany({
    where: q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { summary: { contains: q, mode: "insensitive" } },
            { court: { contains: q, mode: "insensitive" } },
            { citation: { contains: q, mode: "insensitive" } },
            { parties: { contains: q, mode: "insensitive" } },
            { relevance: { contains: q, mode: "insensitive" } },
          ],
        }
      : {},
    orderBy: { date: "desc" },
  });
}

export default async function CasesPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q: raw } = await searchParams;
  const q = raw?.trim() ?? "";
  const { data, error } = await readDb(() => loadCases(q));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Rechtsprechung</h1>
        <p className="mt-1 max-w-3xl text-slate-500">
          EuGH und BGH zu Medizinprodukten. Jede Entscheidung verlinkt die amtliche Fundstelle. Die Liste ist gesät und
          durchsuchbar.
        </p>
      </div>
      <form action="/cases" className="flex max-w-xl gap-2">
        <label htmlFor="case-q" className="sr-only">
          Suche
        </label>
        <input
          id="case-q"
          name="q"
          defaultValue={q}
          placeholder="C-219/15, PIP, Software…"
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-teal-600/30 focus:ring-2"
        />
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
          Suchen
        </button>
      </form>
      <DbBanner message={error} />
      <ul className="divide-y rounded-xl border bg-white">
        {(data ?? []).map((entry) => (
          <li key={entry.id} className="px-5 py-4">
            <p className="text-xs text-teal-700">
              {entry.court} · {entry.jurisdiction} · {formatDate(entry.date)}
            </p>
            <Link href={`/cases/${entry.id}`} className="font-medium hover:underline">
              {entry.title}
            </Link>
            <p className="text-sm text-slate-500">{entry.citation}</p>
          </li>
        ))}
        {(data?.length ?? 0) === 0 && <li className="px-5 py-8 text-sm text-slate-500">Keine Entscheidungen zu dieser Suche.</li>}
      </ul>
    </div>
  );
}
