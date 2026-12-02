import { logComplianceAction } from "../actions";

export default function AuditPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-2">Audit Trail</h1>
      <p className="text-slate-500 mb-8">Unveränderliche Historie aller Aktionen</p>

      <form action={logComplianceAction} className="max-w-md space-y-4">
        <input name="action" placeholder="Aktion (z.B. REVIEW_COMPLETED)" className="w-full border rounded-lg px-4 py-2" required />
        <input name="entityId" placeholder="Entity ID" className="w-full border rounded-lg px-4 py-2" required />
        <button type="submit" className="bg-slate-900 text-white px-5 py-2 rounded-lg">
          Audit-Eintrag schreiben
        </button>
      </form>

      <div className="mt-10 bg-white rounded-xl border p-6">
        <p className="text-sm text-slate-500">Hier erscheinen die Audit-Logs (wird mit echtem Prisma + Auth verbunden).</p>
      </div>
    </div>
  );
}
