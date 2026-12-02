import Link from "next/link";
import { DbBanner } from "@/components/db-banner";
import { getKnowledge } from "@/app/knowledge-actions";
import { readDb } from "@/lib/db";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Knowledge Base" };

export default async function KnowledgePage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const { data, error } = await readDb(() => getKnowledge(q));
  const query = data?.query ?? q ?? "";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Regulatory Knowledge Base</h1>
        <p className="mt-1 text-slate-500">Offizielle Quellen, zitiert und klickbar. Volltexte bleiben auf der Behördenseite.</p>
      </div>

      <form action="/knowledge" className="flex max-w-xl gap-2">
        <label htmlFor="knowledge-q" className="sr-only">
          Suche
        </label>
        <input
          id="knowledge-q"
          name="q"
          defaultValue={query}
          placeholder="MDR, ISO, FDA, Brasilien…"
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-teal-600/30 focus:ring-2"
        />
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
          Suchen
        </button>
      </form>

      <DbBanner message={error} />

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Regularien ({data?.regulations.length ?? 0})</h2>
        {(data?.regulations ?? []).map((regulation) => (
          <article key={regulation.id} className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold">{regulation.title}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {regulation.code} · {regulation.jurisdiction} · {regulation.status}
                  {regulation.effectiveDate ? ` · ${formatDate(regulation.effectiveDate)}` : ""}
                </p>
              </div>
              <a
                href={regulation.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-teal-700 hover:underline"
              >
                Offizielle Quelle
              </a>
            </div>
            <p className="mt-4 text-slate-700">{regulation.summary}</p>
            {regulation.standards.length > 0 ? (
              <p className="mt-3 text-sm text-slate-600">
                Normen:{" "}
                {regulation.standards.map((link, index) => (
                  <span key={link.standard.id}>
                    {index > 0 ? ", " : ""}
                    <Link href={`/standards/${link.standard.id}`} className="text-teal-700 hover:underline">
                      {link.standard.number}
                    </Link>
                  </span>
                ))}
              </p>
            ) : null}
            {regulation.fullTextExcerpt ? (
              <blockquote className="mt-4 border-l-4 border-teal-500 pl-4 text-sm italic text-slate-600">
                {regulation.fullTextExcerpt}
              </blockquote>
            ) : null}
            <p className="mt-4 text-xs text-slate-400">{regulation.sourceCitation}</p>
            {regulation.clauses.length > 0 ? (
              <div className="mt-4">
                <h4 className="text-sm font-medium text-slate-700">Strukturierte Klauseln</h4>
                <ul className="mt-2 space-y-2 text-sm">
                  {regulation.clauses.map((clause) => (
                    <li key={clause.id}>
                      <strong>{clause.number}</strong> – {clause.title}
                      <span className="mt-0.5 block text-slate-500">{clause.content}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        ))}
        {(data?.regulations.length ?? 0) === 0 && (
          <p className="rounded-xl border border-dashed bg-white px-4 py-8 text-center text-sm text-slate-500">
            Keine Regularien für diese Suche.
          </p>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Guidance ({data?.guidance.length ?? 0})</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {(data?.guidance ?? []).map((document) => (
            <article key={document.id} className="rounded-xl border bg-white p-5">
              <p className="text-xs font-medium text-teal-700">
                {document.reference}
                {document.relatedTo ? ` · ${document.relatedTo}` : ""}
              </p>
              <h3 className="mt-1 font-medium">{document.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{document.summary}</p>
              <a href={document.officialUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-teal-700 hover:underline">
                Offizielle Quelle
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Zulassungswege ({data?.pathways.length ?? 0})</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {(data?.pathways ?? []).map((pathway) => (
            <article key={pathway.id} className="rounded-xl border bg-white p-5">
              <p className="text-xs font-medium text-teal-700">{pathway.jurisdiction}</p>
              <h3 className="mt-1 font-medium">{pathway.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{pathway.description}</p>
              {pathway.typicalTimeline ? <p className="mt-2 text-xs text-slate-400">{pathway.typicalTimeline}</p> : null}
              <a href={pathway.officialUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-teal-700 hover:underline">
                Offizielle Quelle
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
