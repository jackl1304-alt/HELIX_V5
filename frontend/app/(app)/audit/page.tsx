import { AuditForm } from "@/components/forms";
import { WriteOnly } from "@/components/write-only";
import { DbBanner } from "@/components/db-banner";
import { formatDateTime } from "@/lib/format";
import { readDb } from "@/lib/db";
import { listAuditLogs } from "@/lib/queries";

export const metadata = { title: "Audit Trail" };

export default async function AuditPage() {
  const { data, error } = await readDb(listAuditLogs);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Audit Trail</h1>
        <p className="mt-1 text-slate-500">Aktionen der Server Actions, geschrieben auf das angemeldete Konto.</p>
      </div>
      <DbBanner message={error} />
      <WriteOnly>
        <AuditForm />
      </WriteOnly>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Zeit</th>
              <th className="px-4 py-3 font-medium">Benutzer</th>
              <th className="px-4 py-3 font-medium">Aktion</th>
              <th className="px-4 py-3 font-medium">Objekt</th>
            </tr>
          </thead>
          <tbody>
            {(data ?? []).map((entry) => (
              <tr key={entry.id} className="border-b last:border-0">
                <td className="whitespace-nowrap px-4 py-3 text-slate-500">{formatDateTime(entry.createdAt)}</td>
                <td className="px-4 py-3">{entry.user.name ?? entry.user.email}</td>
                <td className="px-4 py-3 font-medium">{entry.action}</td>
                <td className="px-4 py-3 text-slate-600">
                  {entry.entity}
                  <span className="mt-0.5 block text-xs text-slate-400">{entry.entityId}</span>
                </td>
              </tr>
            ))}
            {(data?.length ?? 0) === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                  Noch keine Einträge.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
