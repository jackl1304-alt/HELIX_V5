import type { Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const RANK: Record<string, number> = {
  ADMIN: 0,
  REGULATORY_MANAGER: 1,
  COMPLIANCE_OFFICER: 2,
  VIEWER: 3,
};

export function strongestRole(roles: string[]): Role {
  const sorted = [...roles].sort((a, b) => (RANK[a] ?? 9) - (RANK[b] ?? 9));
  const role = sorted[0];
  if (role === "ADMIN" || role === "REGULATORY_MANAGER" || role === "COMPLIANCE_OFFICER" || role === "VIEWER") {
    return role;
  }
  return "VIEWER";
}

export async function roleForUser(userId: string): Promise<Role> {
  const memberships = await prisma.membership.findMany({ where: { userId }, select: { role: true } });
  if (memberships.length === 0) return "VIEWER";
  return strongestRole(memberships.map((membership) => membership.role));
}

export async function ensureSsoUser(email: string, name?: string | null) {
  const normalized = email.trim().toLowerCase();
  const user = await prisma.user.upsert({
    where: { email: normalized },
    update: name ? { name } : {},
    create: { email: normalized, name: name?.trim() || normalized },
  });
  const organization = await prisma.organization.findFirst({ orderBy: { createdAt: "asc" } });
  if (organization) {
    await prisma.membership.upsert({
      where: { userId_organizationId: { userId: user.id, organizationId: organization.id } },
      update: {},
      create: { userId: user.id, organizationId: organization.id, role: "VIEWER" },
    });
  }
  return { ...user, role: await roleForUser(user.id) };
}
