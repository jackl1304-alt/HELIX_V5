import { OrganizationForm, RegulationForm } from "@/components/forms";
import { DbBanner } from "@/components/db-banner";
import { StatusBadge } from "@/components/status-badge";
import { readDb } from "@/lib/db";
import { loadDashboard } from "@/lib/queries";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const { data, error } = await readDb(loadDashboard);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-slate-500">
          {data?.actor
            ? `Aktionen werden bis zur Anmeldung als ${data.actor.name ?? "Benutzer"} (${data.actor.email}) protokolliert.`
            : `Aktionen laufen über ${data?.actorEmail ?? "den Seed-Benutzer"}, sobald die Datenbank steht.`}
        </p>
      </div>

      <DbBanner message={error} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Regularien" value={data?.regulationCount ?? 0} hint="Wissensbasis und eigene Einträge" />
        <Stat label="Offene Workflows" value={data?.openWorkflows ?? 0} hint={`${data?.workflowCount ?? 0} insgesamt`} />
        <Stat label="Organisationen" value={data?.organizationCount ?? 0} />
        <Stat label="Jurisdiktionen" value={data?.jurisdictionCount ?? 0} hint={`${data?.patentCount ?? 0} Patentverweise`} />
      </div>

      <section className="rounded-xl border bg-white p-6">
        <h2 className="font-semibold">Zuletzt in der Bibliothek</h2>
        <ul className="mt-4 divide-y">
          {(data?.recent ?? []).map((regulation) => (
            <li key={regulation.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
              <div>
                <p className="text-xs text-teal-700">
                  {regulation.code} · {regulation.jurisdiction}
                  {regulation.organization ? ` · ${regulation.organization.name}` : " · Globale Wissensbasis"}
                </p>
                <a href={regulation.officialUrl} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
                  {regulation.title}
                </a>
              </div>
              <StatusBadge status={regulation.status} />
            </li>
          ))}
          {(data?.recent.length ?? 0) === 0 && (
            <li className="py-6 text-sm text-slate-500">Keine Regularien. Nach dem Start `npm run db:setup` ausführen.</li>
          )}
        </ul>
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-xl border bg-white p-6">
          <h2 className="mb-4 font-semibold">Neue Organisation</h2>
          <OrganizationForm />
        </section>
        <section className="rounded-xl border bg-white p-6">
          <h2 className="mb-4 font-semibold">Neue Regulierung</h2>
          <RegulationForm organizations={data?.organizations ?? []} />
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
      {hint ? <p className="mt-1 text-xs text-slate-400">{hint}</p> : null}
    </div>
  );
}
