import Link from "next/link";
import { DbBanner } from "@/components/db-banner";
import { prisma } from "@/lib/prisma";
import { readDb } from "@/lib/db";

export const metadata = { title: "Normen" };

const bodies = ["ISO", "IEC", "AAMI", "ASTM"];

async function loadStandards(q: string, body: string, harmonised: string) {
  return prisma.standard.findMany({
    where: {
      ...(body ? { body } : {}),
      ...(harmonised === "mdr" ? { harmonisationMdr: "Harmonisiert" } : {}),
      ...(harmonised === "ivdr" ? { harmonisationIvdr: "Harmonisiert" } : {}),
      ...(harmonised === "none"
        ? { harmonisationMdr: "Nicht im Amtsblatt", harmonisationIvdr: "Nicht im Amtsblatt" }
        : {}),
      ...(q
        ? {
            OR: [
              { number: { contains: q, mode: "insensitive" } },
              { title: { contains: q, mode: "insensitive" } },
              { edition: { contains: q, mode: "insensitive" } },
              { summary: { contains: q, mode: "insensitive" } },
              { ojReference: { contains: q, mode: "insensitive" } },
              { fdaRecognition: { contains: q, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: [{ body: "asc" }, { number: "asc" }],
  });
}

export default async function StandardsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; body?: string; harmonised?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const body = bodies.includes(params.body ?? "") ? (params.body as string) : "";
  const harmonised = ["mdr", "ivdr", "none"].includes(params.harmonised ?? "") ? (params.harmonised as string) : "";
  const { data, error } = await readDb(() => loadStandards(q, body, harmonised));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Normen</h1>
        <p className="mt-1 max-w-3xl text-slate-500">
          Nur Metadaten: Nummer, Titel, Ausgabe, Harmonisierung unter MDR und IVDR, FDA-Anerkennung und der Link zur
          Bezugsquelle. Der Normtext bleibt beim Herausgeber.
        </p>
      </div>
      <DbBanner message={error} />
      <form action="/standards" className="flex flex-wrap gap-2">
        <label htmlFor="standard-q" className="sr-only">
          Suche
        </label>
        <input
          id="standard-q"
          name="q"
          defaultValue={q}
          placeholder="13485, 60601, Biokompatibilität…"
          className="min-w-64 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-teal-600/30 focus:ring-2"
        />
        <select name="body" defaultValue={body} className="rounded-lg border border-slate-200 px-3 py-2 text-sm" aria-label="Herausgeber">
          <option value="">Alle Herausgeber</option>
          {bodies.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select name="harmonised" defaultValue={harmonised} className="rounded-lg border border-slate-200 px-3 py-2 text-sm" aria-label="Harmonisierung">
          <option value="">Jede Harmonisierung</option>
          <option value="mdr">MDR im Amtsblatt</option>
          <option value="ivdr">IVDR im Amtsblatt</option>
          <option value="none">Nicht im Amtsblatt</option>
        </select>
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
          Filtern
        </button>
      </form>
      <ul className="divide-y rounded-xl border bg-white">
        {(data ?? []).map((standard) => (
          <li key={standard.id} className="px-5 py-4">
            <p className="text-xs text-teal-700">
              {standard.body} · {standard.edition} · MDR {standard.harmonisationMdr} · IVDR {standard.harmonisationIvdr}
            </p>
            <Link href={`/standards/${standard.id}`} className="font-medium hover:underline">
              {standard.number}
            </Link>
            <p className="text-sm text-slate-600">{standard.title}</p>
          </li>
        ))}
        {(data?.length ?? 0) === 0 && <li className="px-5 py-8 text-sm text-slate-500">Keine Normen für diesen Filter.</li>}
      </ul>
    </div>
  );
}
