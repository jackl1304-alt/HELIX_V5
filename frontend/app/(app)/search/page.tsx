import Link from "next/link";
import { globalSearch } from "@/lib/search";

export const metadata = { title: "Suche" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q: raw } = await searchParams;
  const q = raw?.trim() ?? "";
  const hits = q.length >= 2 ? await globalSearch(q).catch(() => []) : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Suche</h1>
        <p className="mt-1 max-w-3xl text-slate-500">
          Volltext über Regularien, Normen, Rechtsprechung, Vigilanz und Patente. Postgres nutzt einfache Textsuche und einen
          Teilstring-Vergleich.
        </p>
      </div>
      <form action="/search" className="flex max-w-xl gap-2">
        <label htmlFor="search-q" className="sr-only">
          Suche
        </label>
        <input
          id="search-q"
          name="q"
          defaultValue={q}
          placeholder="ELUVIA, IVDR, C-329/16…"
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-teal-600/30 focus:ring-2"
        />
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
          Suchen
        </button>
      </form>
      <ul className="divide-y rounded-xl border bg-white">
        {hits.map((hit) => (
          <li key={`${hit.kind}-${hit.id}`} className="px-5 py-4">
            <p className="text-xs text-teal-700">{hit.kind}</p>
            <Link href={hit.href} className="font-medium hover:underline">
              {hit.title}
            </Link>
            <p className="text-sm text-slate-500">{hit.snippet}</p>
          </li>
        ))}
        {q.length >= 2 && hits.length === 0 && <li className="px-5 py-8 text-sm text-slate-500">Keine Treffer.</li>}
      </ul>
    </div>
  );
}
