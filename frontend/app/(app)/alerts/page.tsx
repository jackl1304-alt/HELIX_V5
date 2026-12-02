import Link from "next/link";
import { MarkReadForm } from "@/components/platform-forms";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { formatDateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Hinweise" };

export default async function AlertsPage() {
  const session = await getServerSession(authOptions);
  const alerts = session?.user?.id
    ? await prisma.alert.findMany({ where: { userId: session.user.id }, orderBy: { createdAt: "desc" } }).catch(() => [])
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Hinweise</h1>
        <p className="mt-1 max-w-3xl text-slate-500">
          Neue Regularien, MAUDE-Importe und Zulassungsstände erzeugen einen Hinweis für jedes Konto.
        </p>
      </div>
      <ul className="divide-y rounded-xl border bg-white">
        {alerts.map((alert) => (
          <li key={alert.id} className="flex flex-wrap items-start justify-between gap-4 px-5 py-4">
            <div>
              <p className="text-xs text-teal-700">
                {alert.kind} · {formatDateTime(alert.createdAt)}
                {alert.readAt ? " · gelesen" : ""}
              </p>
              {alert.href ? (
                <Link href={alert.href} className="font-medium hover:underline">
                  {alert.title}
                </Link>
              ) : (
                <p className="font-medium">{alert.title}</p>
              )}
              <p className="text-sm text-slate-600">{alert.body}</p>
            </div>
            {alert.readAt ? null : <MarkReadForm id={alert.id} />}
          </li>
        ))}
        {alerts.length === 0 && <li className="px-5 py-8 text-sm text-slate-500">Keine Hinweise.</li>}
      </ul>
    </div>
  );
}
