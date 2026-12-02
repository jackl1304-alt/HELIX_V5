import { createRegulation } from "../actions";

export default function RegulationsPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6">Regularien</h1>
      <p className="text-slate-500 mb-8">Zentrale Bibliothek aller relevanten Regularien</p>

      <form action={createRegulation} className="max-w-2xl bg-white rounded-xl border p-6 space-y-4">
        <h2 className="font-medium">Neue Regulierung anlegen</h2>
        <input name="title" placeholder="Titel der Regulierung" className="w-full border rounded-lg px-4 py-2" required />
        <div className="grid grid-cols-2 gap-4">
          <input name="code" placeholder="Code" className="border rounded-lg px-4 py-2" required />
          <input name="version" placeholder="Version" defaultValue="1.0" className="border rounded-lg px-4 py-2" />
        </div>
        <textarea name="content" placeholder="Vollständiger Text oder Zusammenfassung" className="w-full border rounded-lg px-4 py-2 h-40" required />
        <input type="hidden" name="organizationId" value="org_demo" />
        <button type="submit" className="bg-slate-900 text-white px-6 py-2.5 rounded-lg">
          Regulierung erstellen
        </button>
      </form>
    </div>
  );
}
