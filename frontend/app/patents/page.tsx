import { searchEpoPatents, MEDTECH_CQL_EXAMPLES } from "./epo-actions";

export default async function PatentsPage() {
  // Example real MedTech searches
  const examples = Object.entries(MEDTECH_CQL_EXAMPLES);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">EPO Patent Database</h1>
        <p className="text-slate-500 mt-1">
          Anbindung an die offizielle EPO Open Patent Services (OPS) / Espacenet.
          Alle Links führen zu den echten Patentdokumenten.
        </p>
      </div>

      <div className="bg-white rounded-xl border p-6">
        <h2 className="font-semibold mb-4">MedTech-relevante CPC-Suchen</h2>
        <div className="space-y-3">
          {examples.map(([key, cql]) => (
            <div key={key} className="flex items-center justify-between text-sm">
              <code className="bg-slate-100 px-2 py-1 rounded">{cql}</code>
              <a
                href={`https://worldwide.espacenet.com/patent/search?q=${encodeURIComponent(cql)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-600 hover:underline"
              >
                In Espacenet öffnen →
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl border p-6 text-sm">
        <h3 className="font-medium mb-2">Integration Status</h3>
        <ul className="list-disc pl-5 space-y-1 text-slate-600">
          <li>Offizielle Quelle: <a href="https://www.epo.org/en/searching-for-patents/data/web-services/ops" className="text-teal-600 underline" target="_blank">EPO OPS v3.2</a></li>
          <li>Registrierung: <a href="https://developers.epo.org/" className="text-teal-600 underline" target="_blank">developers.epo.org</a> (kostenlos bis 4 GB/Woche)</li>
          <li>Auth: OAuth2 Client Credentials</li>
          <li>Prisma-Modell <code>PatentReference</code> bereit für Speicherung</li>
          <li>Relevante CPC: A61B (Diagnose/Chirurgie), A61F (Implantate), A61M (Infusion), G16H (Health IT)</li>
        </ul>
      </div>
    </div>
  );
}
