import { currentAccess } from "@/lib/access";

export async function WriteOnly({ children }: { children: React.ReactNode }) {
  const access = await currentAccess();
  if (access.canWrite) return children;
  return <p className="text-sm text-slate-500">Diese Rolle darf Einträge lesen, aber nichts speichern.</p>;
}
