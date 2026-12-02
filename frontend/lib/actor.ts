import { prisma } from "@/lib/prisma";

export function actorEmail(): string {
  return process.env.HELIX_ACTOR_EMAIL?.trim() || "marco@helix.local";
}

export class ActorMissingError extends Error {
  constructor(email: string) {
    super(`Kein Benutzer ${email}. Bitte im Projektroot npm run db:setup ausführen.`);
    this.name = "ActorMissingError";
  }
}

export async function getActor() {
  const email = actorEmail();
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new ActorMissingError(email);
  return user;
}
