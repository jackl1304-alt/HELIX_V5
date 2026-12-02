import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

const WRITE_ROLES = new Set(["ADMIN", "REGULATORY_MANAGER", "COMPLIANCE_OFFICER"]);

export function canWrite(role: string | null | undefined): boolean {
  return WRITE_ROLES.has(role ?? "");
}

export function roleLabel(role: string | null | undefined): string {
  switch (role) {
    case "ADMIN":
      return "Admin";
    case "REGULATORY_MANAGER":
      return "Regulatory Manager";
    case "COMPLIANCE_OFFICER":
      return "Compliance";
    case "VIEWER":
      return "Leser";
    default:
      return role || "Leser";
  }
}

export async function currentAccess() {
  const session = await getServerSession(authOptions);
  return {
    session,
    canWrite: canWrite(session?.user?.role),
    userId: session?.user?.id ?? null,
  };
}
