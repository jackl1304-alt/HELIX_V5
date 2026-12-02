import { ApprovalForm } from "@/components/platform-forms";
import { DbBanner } from "@/components/db-banner";
import { StatusBadge } from "@/components/status-badge";
import { WriteOnly } from "@/components/write-only";
import { formatDate } from "@/lib/format";
import { listOrganizations } from "@/lib/queries";
import { prisma } from "@/lib/prisma";
import { readDb } from "@/lib/db";

export const metadata = { title: "Zulassungen" };

export default async function ApprovalsPage() {
  const { data, error } = await readDb(() =>
    prisma.approval.findMany({
      orderBy: { updatedAt: "desc" },
      include: { organization: { select: { name: true } } },
    }),
  );
  const organizations = await readDb(listOrganizations);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Laufende Zulassungen</h1>
        <p className="mt-1 max-w-3xl text-slate-500">
          Interner Tracker der Organisation. Die Einträge sind keine Registerauszüge von FDA oder EUDAMED. Die IVDR selbst
          liegt als Regulierung in der Wissensbasis.
        </p>
      </div>
      <DbBanner message={error} />
      <ul className="divide-y rounded-xl border bg-white">
        {(data ?? []).map((approval) => (
          <li key={approval.id} className="space-y-2 px-5 py-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs text-teal-700">
                  {approval.pathway} · {approval.jurisdiction} · {approval.organization.name}
                  {approval.referenceCode ? ` · ${approval.referenceCode}` : ""}
                </p>
                <p className="font-medium">{approval.productName}</p>
                <p className="text-sm text-slate-500">
                  {approval.ownerName ? `${approval.ownerName} · ` : ""}
                  eingereicht {formatDate(approval.submittedOn)} · Ziel {formatDate(approval.targetDate)}
                </p>
              </div>
              <StatusBadge status={approval.status} />
            </div>
            <p className="text-sm leading-6 text-slate-600">{approval.notes}</p>
            {approval.officialUrl ? (
              <a href={approval.officialUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-teal-700 hover:underline">
                Amtliche Quelle
              </a>
            ) : null}
          </li>
        ))}
        {(data?.length ?? 0) === 0 && <li className="px-5 py-8 text-sm text-slate-500">Noch keine Vorgänge.</li>}
      </ul>
      <section className="rounded-xl border bg-white p-6">
        <h2 className="mb-4 font-semibold">Neuer Vorgang</h2>
        <WriteOnly>
          <ApprovalForm organizations={organizations.data ?? []} />
        </WriteOnly>
      </section>
    </div>
  );
}
