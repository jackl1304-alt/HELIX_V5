"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ActionResult } from "@/lib/action-result";
import { notifyUsers } from "@/lib/alerts";
import { ActorMissingError, ForbiddenError, getActor } from "@/lib/actor";
import { prisma } from "@/lib/prisma";
import { WORKFLOW_STATUSES } from "@/lib/workflow";

const CreateOrganizationSchema = z.object({
  name: z.string().trim().min(2, "Name muss mindestens 2 Zeichen haben"),
});

const CreateRegulationSchema = z.object({
  title: z.string().trim().min(3, "Titel muss mindestens 3 Zeichen haben"),
  code: z.string().trim().min(2, "Code muss mindestens 2 Zeichen haben"),
  version: z.string().trim().min(1, "Version fehlt"),
  jurisdiction: z.string().trim().min(2, "Jurisdiktion fehlt"),
  officialUrl: z.string().trim().url("Offizielle URL ist ungültig"),
  summary: z.string().trim().min(10, "Zusammenfassung muss mindestens 10 Zeichen haben"),
  sourceCitation: z.string().trim().min(3, "Quellenangabe fehlt"),
  organizationId: z.string().trim(),
});

const CreateWorkflowSchema = z.object({
  name: z.string().trim().min(3, "Name muss mindestens 3 Zeichen haben"),
  status: z.enum(WORKFLOW_STATUSES),
  organizationId: z.string().trim().min(1, "Organisation fehlt"),
});

function field(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function zodMessage(error: z.ZodError): string {
  return error.issues.map((issue) => issue.message).join(" ");
}

function failure(error: unknown): ActionResult {
  console.error(error);
  if (error instanceof ActorMissingError || error instanceof ForbiddenError) {
    return { ok: false, message: error.message };
  }
  return { ok: false, message: "Speichern fehlgeschlagen. Läuft die Datenbank?" };
}

export async function createOrganization(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = CreateOrganizationSchema.safeParse({ name: field(formData, "name") });
  if (!parsed.success) return { ok: false, message: zodMessage(parsed.error) };

  try {
    const actor = await getActor();
    const org = await prisma.organization.create({
      data: {
        name: parsed.data.name,
        members: { create: { role: "ADMIN", userId: actor.id } },
      },
    });
    await prisma.auditLog.create({
      data: {
        action: "CREATE_ORGANIZATION",
        entity: "Organization",
        entityId: org.id,
        details: { name: org.name },
        userId: actor.id,
      },
    });
    revalidatePath("/dashboard");
    revalidatePath("/regulations");
    revalidatePath("/workflows");
    revalidatePath("/audit");
    return { ok: true, message: `Organisation „${org.name}“ angelegt.` };
  } catch (error) {
    return failure(error);
  }
}

export async function createRegulation(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = CreateRegulationSchema.safeParse({
    title: field(formData, "title"),
    code: field(formData, "code"),
    version: field(formData, "version") || "1.0",
    jurisdiction: field(formData, "jurisdiction"),
    officialUrl: field(formData, "officialUrl"),
    summary: field(formData, "summary"),
    sourceCitation: field(formData, "sourceCitation"),
    organizationId: field(formData, "organizationId"),
  });
  if (!parsed.success) return { ok: false, message: zodMessage(parsed.error) };

  try {
    const actor = await getActor();
    const organizationId = parsed.data.organizationId || null;
    if (organizationId) {
      const org = await prisma.organization.findUnique({ where: { id: organizationId } });
      if (!org) return { ok: false, message: "Organisation nicht gefunden." };
    }

    const regulation = await prisma.regulation.create({
      data: {
        title: parsed.data.title,
        code: parsed.data.code,
        version: parsed.data.version,
        jurisdiction: parsed.data.jurisdiction,
        officialUrl: parsed.data.officialUrl,
        summary: parsed.data.summary,
        sourceCitation: parsed.data.sourceCitation,
        status: "In force",
        organizationId,
      },
    });
    await prisma.auditLog.create({
      data: {
        action: "CREATE_REGULATION",
        entity: "Regulation",
        entityId: regulation.id,
        details: { title: regulation.title, code: regulation.code },
        userId: actor.id,
      },
    });
    await notifyUsers({
      title: `Neue Regulierung ${regulation.code}`,
      body: regulation.title,
      kind: "REGULATION",
      href: "/regulations",
    });
    revalidatePath("/dashboard");
    revalidatePath("/regulations");
    revalidatePath("/knowledge");
    revalidatePath("/");
    revalidatePath("/audit");
    revalidatePath("/alerts");
    return { ok: true, message: `Regulierung „${regulation.code}“ gespeichert.` };
  } catch (error) {
    return failure(error);
  }
}

export async function logComplianceAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const actionName = field(formData, "action").trim();
  const entityId = field(formData, "entityId").trim();
  if (actionName.length < 2 || entityId.length < 1) {
    return { ok: false, message: "Aktion und Entity-ID werden benötigt." };
  }

  try {
    const actor = await getActor();
    await prisma.auditLog.create({
      data: {
        action: actionName,
        entity: "ComplianceAction",
        entityId,
        userId: actor.id,
        details: { source: "server-action" },
      },
    });
    revalidatePath("/audit");
    revalidatePath("/dashboard");
    return { ok: true, message: "Audit-Eintrag geschrieben." };
  } catch (error) {
    return failure(error);
  }
}

export async function createWorkflow(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = CreateWorkflowSchema.safeParse({
    name: field(formData, "name"),
    status: field(formData, "status"),
    organizationId: field(formData, "organizationId"),
  });
  if (!parsed.success) return { ok: false, message: zodMessage(parsed.error) };

  try {
    const actor = await getActor();
    const org = await prisma.organization.findUnique({ where: { id: parsed.data.organizationId } });
    if (!org) return { ok: false, message: "Organisation nicht gefunden." };

    const workflow = await prisma.workflow.create({
      data: {
        name: parsed.data.name,
        status: parsed.data.status,
        organizationId: org.id,
      },
    });
    await prisma.auditLog.create({
      data: {
        action: "CREATE_WORKFLOW",
        entity: "Workflow",
        entityId: workflow.id,
        details: { name: workflow.name, status: workflow.status },
        userId: actor.id,
      },
    });
    revalidatePath("/workflows");
    revalidatePath("/dashboard");
    revalidatePath("/audit");
    return { ok: true, message: `Workflow „${workflow.name}“ angelegt.` };
  } catch (error) {
    return failure(error);
  }
}

export async function updateWorkflowStatus(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const id = field(formData, "id");
  const parsed = z.enum(WORKFLOW_STATUSES).safeParse(field(formData, "status"));
  if (!id || !parsed.success) return { ok: false, message: "Status ungültig." };

  try {
    const actor = await getActor();
    const workflow = await prisma.workflow.update({
      where: { id },
      data: { status: parsed.data },
    });
    await prisma.auditLog.create({
      data: {
        action: "UPDATE_WORKFLOW",
        entity: "Workflow",
        entityId: workflow.id,
        details: { name: workflow.name, status: workflow.status },
        userId: actor.id,
      },
    });
    revalidatePath("/workflows");
    revalidatePath("/dashboard");
    revalidatePath("/audit");
    return { ok: true, message: `Status von „${workflow.name}“ ist jetzt ${workflow.status}.` };
  } catch (error) {
    return failure(error);
  }
}
