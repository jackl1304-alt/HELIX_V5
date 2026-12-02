import { createOrganization, createRegulation } from "./actions";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-slate-500 mt-1">Willkommen bei HELIX V5</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border p-6 shadow-sm">
          <h3 className="font-medium">Compliance Status</h3>
          <p className="text-3xl font-bold text-teal-600 mt-2">92%</p>
        </div>
        <div className="bg-white rounded-xl border p-6 shadow-sm">
          <h3 className="font-medium">Offene Workflows</h3>
          <p className="text-3xl font-bold text-slate-900 mt-2">7</p>
        </div>
        <div className="bg-white rounded-xl border p-6 shadow-sm">
          <h3 className="font-medium">Regularien</h3>
          <p className="text-3xl font-bold text-slate-900 mt-2">24</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Organisation anlegen */}
        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold mb-4">Neue Organisation</h2>
          <form action={createOrganization} className="space-y-4">
            <input
              name="name"
              placeholder="Organisationsname"
              className="w-full border rounded-lg px-4 py-2"
              required
            />
            <button
              type="submit"
              className="bg-slate-900 text-white px-5 py-2 rounded-lg hover:bg-slate-800"
            >
              Organisation erstellen
            </button>
          </form>
        </div>

        {/* Regulierung anlegen */}
        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold mb-4">Neue Regulierung</h2>
          <form action={createRegulation} className="space-y-4">
            <input name="title" placeholder="Titel" className="w-full border rounded-lg px-4 py-2" required />
            <input name="code" placeholder="Code (z.B. MDR-2017)" className="w-full border rounded-lg px-4 py-2" required />
            <input name="version" placeholder="Version" defaultValue="1.0" className="w-full border rounded-lg px-4 py-2" />
            <textarea name="content" placeholder="Inhalt / Zusammenfassung" className="w-full border rounded-lg px-4 py-2 h-24" required />
            <input type="hidden" name="organizationId" value="org_demo" />
            <button
              type="submit"
              className="bg-teal-600 text-white px-5 py-2 rounded-lg hover:bg-teal-700"
            >
              Regulierung speichern
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
