import { RegulationForm } from "@/components/forms";
import { WriteOnly } from "@/components/write-only";
import { DbBanner } from "@/components/db-banner";
import { StatusBadge } from "@/components/status-badge";
import { readDb } from "@/lib/db";
import { listOrganizations, listRegulations } from "@/lib/queries";

export const metadata = { title: "Regularien" };

export default async function RegulationsPage() {
  const [regulations, organizations] = await Promise.all([readDb(listRegulations), readDb(listOrganizations)]);
  const error = regulations.error ?? organizations.error;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Regularien</h1>
        <p className="mt-1 text-slate-500">Globale Wissensbasis und Einträge eurer Organisationen.</p>
      </div>
      <DbBanner message={error} />

      <ul className="space-y-3">
        {(regulations.data ?? []).map((regulation) => (
          <li key={regulation.id} className="rounded-xl border bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-teal-700">
                  {regulation.code} · {regulation.jurisdiction} · {regulation.version}
                </p>
                <h2 className="mt-1 font-medium">{regulation.title}</h2>
              </div>
              <StatusBadge status={regulation.status} />
            </div>
            <p className="mt-3 line-clamp-3 text-sm text-slate-600">{regulation.summary}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm">
              <a href={regulation.officialUrl} target="_blank" rel="noopener noreferrer" className="text-teal-700 hover:underline">
                Offizielle Quelle
              </a>
              <span className="text-slate-400">
                {regulation.organization?.name ?? "Globale Wissensbasis"}
                {regulation._count.clauses > 0 ? ` · ${regulation._count.clauses} Klauseln` : ""}
              </span>
            </div>
          </li>
        ))}
        {(regulations.data?.length ?? 0) === 0 && (
          <li className="rounded-xl border border-dashed bg-white px-4 py-8 text-center text-sm text-slate-500">
            Noch keine Regularien gespeichert.
          </li>
        )}
      </ul>

      <section className="max-w-3xl rounded-xl border bg-white p-6">
        <h2 className="mb-4 font-semibold">Neue Regulierung anlegen</h2>
        <WriteOnly>
          <RegulationForm organizations={organizations.data ?? []} />
        </WriteOnly>
      </section>
    </div>
  );
}
