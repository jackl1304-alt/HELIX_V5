"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ActionResult } from "@/lib/action-result";
import { notifyUsers } from "@/lib/alerts";
import { ActorMissingError, ForbiddenError, getActor } from "@/lib/actor";
import { askKnowledge } from "@/lib/assistant";
import { prisma } from "@/lib/prisma";

const approvalStatuses = ["Vorbereitung", "Eingereicht", "In Prüfung", "Nachforderung", "Zugelassen"] as const;

function field(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function failure(error: unknown): ActionResult {
  console.error(error);
  if (error instanceof ActorMissingError || error instanceof ForbiddenError) return { ok: false, message: error.message };
  return { ok: false, message: "Speichern fehlgeschlagen. Läuft die Datenbank?" };
}

export async function createApproval(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const parsed = z
    .object({
      productName: z.string().trim().min(3),
      pathway: z.string().trim().min(2),
      jurisdiction: z.string().trim().min(2),
      status: z.enum(approvalStatuses),
      notes: z.string().trim().min(10),
      officialUrl: z.string().trim().url().optional().or(z.literal("")),
      organizationId: z.string().trim().min(1),
    })
    .safeParse({
      productName: field(formData, "productName"),
      pathway: field(formData, "pathway"),
      jurisdiction: field(formData, "jurisdiction"),
      status: field(formData, "status"),
      notes: field(formData, "notes"),
      officialUrl: field(formData, "officialUrl"),
      organizationId: field(formData, "organizationId"),
    });
  if (!parsed.success) return { ok: false, message: "Bitte Produkt, Weg, Jurisdiktion, Status und eine Notiz angeben." };

  try {
    const actor = await getActor();
    const approval = await prisma.approval.create({
      data: {
        ...parsed.data,
        officialUrl: parsed.data.officialUrl || null,
        ownerName: actor.name ?? actor.email,
      },
    });
    await notifyUsers({
      title: `Zulassung ${approval.productName}`,
      body: `${approval.pathway} ist auf ${approval.status} gesetzt.`,
      kind: "APPROVAL",
      href: "/approvals",
    });
    revalidatePath("/approvals");
    revalidatePath("/alerts");
    revalidatePath("/dashboard");
    return { ok: true, message: "Zulassungsvorgang gespeichert." };
  } catch (error) {
    return failure(error);
  }
}

export async function createProject(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const parsed = z
    .object({
      name: z.string().trim().min(3),
      code: z.string().trim().min(2),
      description: z.string().trim().min(10),
      organizationId: z.string().trim().min(1),
    })
    .safeParse({
      name: field(formData, "name"),
      code: field(formData, "code"),
      description: field(formData, "description"),
      organizationId: field(formData, "organizationId"),
    });
  if (!parsed.success) return { ok: false, message: "Name, Kürzel, Beschreibung und Organisation werden benötigt." };

  try {
    await getActor();
    const project = await prisma.project.create({
      data: { ...parsed.data, status: "In Bearbeitung" },
    });
    revalidatePath("/projects");
    return { ok: true, message: `Projekt ${project.code} angelegt.`, };
  } catch (error) {
    return failure(error);
  }
}

export async function addProjectFile(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const projectId = field(formData, "projectId");
  const title = field(formData, "title").trim();
  const notes = field(formData, "notes").trim();
  const upload = formData.get("file");
  if (!projectId || title.length < 3) return { ok: false, message: "Titel und Projekt werden benötigt." };

  try {
    const actor = await getActor();
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) return { ok: false, message: "Projekt nicht gefunden." };

    let fileName = "notiz.txt";
    let mimeType = "text/plain";
    let content: Buffer | null = null;
    if (upload instanceof File && upload.size > 0) {
      if (upload.size > 1_500_000) return { ok: false, message: "Dateien über 1,5 MB nimmt die Aktion nicht an." };
      fileName = upload.name || fileName;
      mimeType = upload.type || "application/octet-stream";
      content = Buffer.from(await upload.arrayBuffer());
    } else if (notes.length < 3) {
      return { ok: false, message: "Ohne Datei braucht der Eintrag eine Notiz." };
    }

    const textContent = new Uint8Array(content ?? Buffer.from(notes, "utf8"));
    await prisma.projectFile.create({
      data: {
        projectId,
        title,
        fileName: content ? fileName : `${title.replace(/\s+/g, "-").slice(0, 40)}.txt`,
        mimeType: content ? mimeType : "text/plain",
        sizeBytes: textContent.byteLength,
        notes: notes || null,
        content: textContent,
      },
    });
    await prisma.auditLog.create({
      data: {
        action: "ADD_PROJECT_FILE",
        entity: "Project",
        entityId: projectId,
        userId: actor.id,
        details: { title },
      },
    });
    revalidatePath(`/projects/${projectId}`);
    revalidatePath("/projects");
    return { ok: true, message: content ? "Datei gespeichert." : "Notiz als Datei gespeichert." };
  } catch (error) {
    return failure(error);
  }
}

export async function markAlertRead(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const id = field(formData, "id");
  try {
    const { getServerSession } = await import("next-auth");
    const { authOptions } = await import("@/auth");
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) return { ok: false, message: "Bitte anmelden." };
    await prisma.alert.updateMany({
      where: { id, userId: session.user.id, readAt: null },
      data: { readAt: new Date() },
    });
    revalidatePath("/alerts");
    revalidatePath("/dashboard");
    return { ok: true, message: "Als gelesen markiert." };
  } catch (error) {
    return failure(error);
  }
}

const memberRoles = ["ADMIN", "REGULATORY_MANAGER", "COMPLIANCE_OFFICER", "VIEWER"] as const;

export async function updateMemberRole(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const parsed = z
    .object({ membershipId: z.string().trim().min(1), role: z.enum(memberRoles) })
    .safeParse({ membershipId: field(formData, "membershipId"), role: field(formData, "role") });
  if (!parsed.success) return { ok: false, message: "Rolle oder Mitgliedschaft fehlt." };
  try {
    const { getServerSession } = await import("next-auth");
    const { authOptions } = await import("@/auth");
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "ADMIN") return { ok: false, message: "Nur ein Admin ändert Rollen." };
    const membership = await prisma.membership.findUnique({
      where: { id: parsed.data.membershipId },
      include: { user: { select: { email: true } } },
    });
    if (!membership) return { ok: false, message: "Mitgliedschaft nicht gefunden." };
    if (membership.userId === session.user.id && parsed.data.role !== "ADMIN") {
      return { ok: false, message: "Das eigene Admin-Konto bleibt Admin." };
    }
    await prisma.membership.update({ where: { id: membership.id }, data: { role: parsed.data.role } });
    await prisma.auditLog.create({
      data: {
        action: "CHANGE_ROLE",
        entity: "Membership",
        entityId: membership.id,
        userId: session.user.id,
        details: { email: membership.user.email, role: parsed.data.role },
      },
    });
    revalidatePath("/team");
    revalidatePath("/audit");
    return { ok: true, message: `Rolle von ${membership.user.email} ist jetzt ${parsed.data.role}.` };
  } catch (error) {
    return failure(error);
  }
}

export async function askAssistant(_prev: { answer: string; mode: string } | null, formData: FormData) {
  const question = field(formData, "question").trim();
  if (question.length < 3) return { answer: "Die Frage braucht mindestens 3 Zeichen.", mode: "fallback" };
  const result = await askKnowledge(question);
  return { answer: result.answer, mode: result.mode, hits: result.hits };
}
