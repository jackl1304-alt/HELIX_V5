import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { canWrite } from "@/lib/access";
import { prisma } from "@/lib/prisma";

export function actorEmail(): string {
  return process.env.HELIX_ACTOR_EMAIL?.trim() || "marco@helix.local";
}

export class ActorMissingError extends Error {
  constructor(email: string) {
    super(email === "keine Sitzung" ? "Bitte anmelden." : `Kein Benutzer ${email}. Bitte anmelden oder den Seed ausführen.`);
    this.name = "ActorMissingError";
  }
}

export class ForbiddenError extends Error {
  constructor() {
    super("Diese Rolle darf keine Änderungen speichern.");
    this.name = "ForbiddenError";
  }
}

export async function getActor() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new ActorMissingError("keine Sitzung");
  if (!canWrite(session.user.role)) throw new ForbiddenError();
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) throw new ActorMissingError(session.user.email ?? "");
  return user;
}
