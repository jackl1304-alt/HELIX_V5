import Link from "next/link";
import { OrganizationForm, RegulationForm } from "@/components/forms";
import { DbBanner } from "@/components/db-banner";
import { StatusBadge } from "@/components/status-badge";
import { WriteOnly } from "@/components/write-only";
import { currentAccess, roleLabel } from "@/lib/access";
import { readDb } from "@/lib/db";
import { loadDashboard } from "@/lib/queries";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const { data, error } = await readDb(loadDashboard);
  const access = await currentAccess();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-slate-500">
          {access.session?.user
            ? `Angemeldet als ${access.session.user.name ?? access.session.user.email} (${roleLabel(access.session.user.role)}).`
            : "Nicht angemeldet."}
        </p>
      </div>

      <DbBanner message={error} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Regularien" value={data?.regulationCount ?? 0} hint="Wissensbasis und eigene Einträge" />
        <Stat label="Offene Workflows" value={data?.openWorkflows ?? 0} hint={`${data?.workflowCount ?? 0} insgesamt`} />
        <Stat label="Organisationen" value={data?.organizationCount ?? 0} />
        <Stat label="Jurisdiktionen" value={data?.jurisdictionCount ?? 0} hint={`${data?.patentCount ?? 0} Patentverweise`} />
        <Stat label="Vigilanz" value={data?.vigilanceCount ?? 0} hint="MAUDE, BfArM, MHRA, EUDAMED" href="/vigilance" />
        <Stat label="Entscheidungen" value={data?.caseCount ?? 0} hint="EuGH und BGH" href="/cases" />
        <Stat label="Zulassungen" value={data?.approvalCount ?? 0} hint="Interner Tracker" href="/approvals" />
        <Stat label="Ungelesen" value={data?.unreadAlerts ?? 0} hint="Hinweise" href="/alerts" />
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
          <WriteOnly>
            <OrganizationForm />
          </WriteOnly>
        </section>
        <section className="rounded-xl border bg-white p-6">
          <h2 className="mb-4 font-semibold">Neue Regulierung</h2>
          <WriteOnly>
            <RegulationForm organizations={data?.organizations ?? []} />
          </WriteOnly>
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value, hint, href }: { label: string; value: number; hint?: string; href?: string }) {
  const body = (
    <>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
      {hint ? <p className="mt-1 text-xs text-slate-400">{hint}</p> : null}
    </>
  );
  if (!href) return <div className="rounded-xl border bg-white p-5 shadow-sm">{body}</div>;
  return (
    <Link href={href} className="rounded-xl border bg-white p-5 shadow-sm hover:border-teal-600">
      {body}
    </Link>
  );
}
