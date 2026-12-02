import { getGlobalKnowledgeBase } from "./knowledge-actions";
import Link from "next/link";

export default async function KnowledgePage() {
  const regulations = await getGlobalKnowledgeBase();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Regulatory Knowledge Base</h1>
        <p className="text-slate-500 mt-1">
          Echte, offizielle Quellen – vollständig zitiert und klickbar. Keine Demo-Daten.
        </p>
      </div>

      <div className="space-y-6">
        {regulations.map((reg) => (
          <article key={reg.code} className="bg-white rounded-xl border p-6 shadow-sm">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h2 className="text-xl font-semibold">{reg.title}</h2>
                <p className="text-sm text-slate-500 mt-1">
                  {reg.code} · {reg.jurisdiction} · {reg.status}
                </p>
              </div>
              <a
                href={reg.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-600 hover:underline text-sm font-medium whitespace-nowrap"
              >
                Offizielle Quelle →
              </a>
            </div>

            <p className="mt-4 text-slate-700">{reg.summary}</p>

            {reg.fullTextExcerpt && (
              <blockquote className="mt-4 border-l-4 border-teal-500 pl-4 text-sm italic text-slate-600">
                {reg.fullTextExcerpt}
              </blockquote>
            )}

            <p className="mt-4 text-xs text-slate-400">{reg.sourceCitation}</p>

            {reg.clauses && reg.clauses.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-medium text-slate-700">Strukturierte Klauseln</h3>
                <ul className="mt-2 space-y-1 text-sm">
                  {reg.clauses.map((c) => (
                    <li key={c.number}>
                      <strong>{c.number}</strong> – {c.title}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
