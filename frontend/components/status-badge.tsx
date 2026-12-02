export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const tone =
    normalized.includes("force") ||
    normalized.includes("current") ||
    normalized === "final" ||
    normalized === "abgeschlossen"
      ? "bg-teal-50 text-teal-800"
      : normalized.includes("prüfung")
        ? "bg-sky-50 text-sky-800"
        : normalized === "offen"
          ? "bg-amber-50 text-amber-900"
          : "bg-slate-100 text-slate-700";

  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${tone}`}>{status}</span>;
}
