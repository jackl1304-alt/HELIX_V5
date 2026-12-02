import { prisma } from "@/lib/prisma";

export async function notifyUsers(input: { title: string; body: string; kind: string; href?: string }) {
  try {
    const users = await prisma.user.findMany({ select: { id: true } });
    if (users.length === 0) return;
    await prisma.alert.createMany({
      data: users.map((user) => ({
        userId: user.id,
        title: input.title,
        body: input.body,
        kind: input.kind,
        href: input.href ?? null,
      })),
    });
  } catch (error) {
    console.error(error);
  }
}
