import Link from "next/link";
import { searchEpoPatents } from "@/app/epo-actions";
import { DbBanner } from "@/components/db-banner";
import { MEDTECH_CQL_EXAMPLES, epoCredentialsConfigured, espacenetSearchUrl } from "@/lib/epo";
import { readDb } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { listStoredPatents } from "@/lib/queries";

export const metadata = { title: "EPO Patente" };

export default async function PatentsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const configured = epoCredentialsConfigured();
  const search = query ? await searchEpoPatents(query) : null;
  const stored = await readDb(() => listStoredPatents());

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">EPO Patent Database</h1>
        <p className="mt-1 max-w-3xl text-slate-500">
          Suche über die offiziellen Open Patent Services. Ohne Schlüssel bleibt die Seite nutzbar und öffnet dieselbe Anfrage in Espacenet.
        </p>
      </div>

      <div className={`rounded-xl border px-4 py-3 text-sm ${configured ? "border-teal-200 bg-teal-50 text-teal-900" : "border-slate-200 bg-white text-slate-600"}`}>
        {configured
          ? "EPO OPS Schlüssel sind gesetzt. Treffer werden als Patentverweise gespeichert."
          : "EPO OPS Schlüssel fehlen. Registrierung unter developers.epo.org, Variablen EPO_OPS_CONSUMER_KEY und EPO_OPS_CONSUMER_SECRET."}{" "}
        <a href="https://developers.epo.org/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">
          developers.epo.org
        </a>
      </div>

      <form action="/patents" className="flex max-w-3xl flex-col gap-2 sm:flex-row">
        <label htmlFor="patent-q" className="sr-only">
          CQL-Suche
        </label>
        <input
          id="patent-q"
          name="q"
          defaultValue={query}
          placeholder='cpc=A61B AND ta="surgical instrument"'
          className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm outline-none ring-teal-600/30 focus:ring-2"
        />
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
          Suchen
        </button>
      </form>

      <section className="rounded-xl border bg-white p-6">
        <h2 className="font-semibold">MedTech-relevante CPC-Suchen</h2>
        <ul className="mt-4 space-y-3">
          {Object.entries(MEDTECH_CQL_EXAMPLES).map(([key, cql]) => (
            <li key={key} className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <code className="rounded bg-slate-100 px-2 py-1">{cql}</code>
              <span className="flex gap-4">
                <Link href={`/patents?q=${encodeURIComponent(cql)}`} className="text-teal-700 hover:underline">
                  In HELIX suchen
                </Link>
                <a href={espacenetSearchUrl(cql)} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:underline">
                  Espacenet
                </a>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {search ? (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-lg font-semibold">
              {search.source === "epo-ops" ? "Treffer von EPO OPS" : "Suche ohne OPS"}
              {typeof search.totalCount === "number" ? ` · ${search.totalCount} gesamt` : ""}
            </h2>
            <a href={search.espacenetUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-teal-700 hover:underline">
              Dieselbe Anfrage in Espacenet
            </a>
          </div>
          {search.message ? (
            <p className={`rounded-xl border px-4 py-3 text-sm ${search.source === "fallback" ? "border-amber-200 bg-amber-50 text-amber-950" : "border-slate-200 bg-white text-slate-600"}`}>
              {search.message}
              {search.stored ? ` ${search.stored} Treffer gespeichert.` : ""}
            </p>
          ) : search.stored ? (
            <p className="text-sm text-slate-500">{search.stored} Treffer in der Datenbank gespeichert.</p>
          ) : null}
          <ul className="space-y-3">
            {search.results.map((result) => (
              <li key={result.patentNumber} className="rounded-xl border bg-white p-5">
                <p className="text-xs font-medium text-teal-700">
                  {result.patentNumber}
                  {result.publicationDate ? ` · ${formatDate(result.publicationDate)}` : ""}
                </p>
                <h3 className="mt-1 font-medium">{result.title}</h3>
                {result.abstract ? <p className="mt-2 text-sm text-slate-600">{result.abstract}</p> : null}
                <p className="mt-2 text-xs text-slate-500">
                  {[result.applicants.join(", "), result.cpcClasses.slice(0, 6).join(", ")].filter(Boolean).join(" · ")}
                </p>
                <a href={result.espacenetUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-teal-700 hover:underline">
                  In Espacenet öffnen
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Gespeicherte Patentverweise</h2>
        <DbBanner message={stored.error} />
        <ul className="space-y-3">
          {(stored.data ?? []).map((patent) => (
            <li key={patent.id} className="rounded-xl border bg-white p-5">
              <p className="text-xs text-teal-700">
                {patent.patentNumber ?? patent.jurisdiction} · {patent.source}
              </p>
              <h3 className="mt-1 font-medium">{patent.title}</h3>
              {patent.abstract ? <p className="mt-2 line-clamp-3 text-sm text-slate-600">{patent.abstract}</p> : null}
              <a href={patent.officialUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-teal-700 hover:underline">
                Offizielle Quelle
              </a>
            </li>
          ))}
          {(stored.data?.length ?? 0) === 0 && (
            <li className="rounded-xl border border-dashed bg-white px-4 py-8 text-center text-sm text-slate-500">
              Noch keine Patente gespeichert. Mit gesetzten OPS-Schlüsseln legt eine Suche die Treffer hier ab.
            </li>
          )}
        </ul>
      </section>
    </div>
  );
}
