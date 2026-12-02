"use client";

export default function AppError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="max-w-lg rounded-xl border bg-white p-6">
      <h1 className="text-xl font-semibold">Die Seite konnte nicht geladen werden</h1>
      <p className="mt-2 text-sm text-slate-600">
        Wenn die Datenbank nicht läuft, im Projektroot <code className="rounded bg-slate-100 px-1">npm run db:setup</code> ausführen.
      </p>
      <button type="button" onClick={reset} className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">
        Erneut versuchen
      </button>
    </div>
  );
}
