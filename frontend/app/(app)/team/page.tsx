import { RoleForm } from "@/components/platform-forms";
import { currentAccess, roleLabel } from "@/lib/access";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Rollen" };

export default async function TeamPage() {
  const access = await currentAccess();
  const memberships = await prisma.membership
    .findMany({
      orderBy: [{ organization: { name: "asc" } }, { user: { email: "asc" } }],
      include: { user: { select: { name: true, email: true } }, organization: { select: { name: true } } },
    })
    .catch(() => []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Rollen</h1>
        <p className="mt-1 max-w-3xl text-slate-500">
          Ein Konto aus Microsoft Entra ID, Google oder einem Unternehmens-IdP landet in der ersten Organisation als
          Leser. Bestehende Rollen bleiben. Nur ein Admin ändert sie.
        </p>
      </div>
      <ul className="divide-y rounded-xl border bg-white">
        {memberships.map((membership) => (
          <li key={membership.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div>
              <p className="font-medium">{membership.user.name || membership.user.email}</p>
              <p className="text-sm text-slate-500">
                {membership.user.email} · {membership.organization.name}
              </p>
            </div>
            {access.session?.user?.role === "ADMIN" ? (
              <RoleForm membershipId={membership.id} role={membership.role} />
            ) : (
              <span className="text-sm text-slate-500">{roleLabel(membership.role)}</span>
            )}
          </li>
        ))}
        {memberships.length === 0 && <li className="px-5 py-8 text-sm text-slate-500">Keine Mitgliedschaften.</li>}
      </ul>
    </div>
  );
}
