import { z } from "zod";
import { revalidatePath } from "next/cache";

// Placeholder Prisma client (replace with real import once generated)
const prisma = {
  organization: { create: async (data: any) => ({ id: "org_" + Date.now(), ...data }) },
  regulation: { create: async (data: any) => ({ id: "reg_" + Date.now(), ...data }) },
  auditLog: { create: async (data: any) => ({ id: "audit_" + Date.now(), ...data }) },
};

// === Schemas ===
const CreateOrganizationSchema = z.object({
  name: z.string().min(2, "Name muss mindestens 2 Zeichen haben"),
});

const CreateRegulationSchema = z.object({
  title: z.string().min(3),
  code: z.string().min(2),
  version: z.string(),
  content: z.string().min(10),
  organizationId: z.string(),
});

// === Server Actions ===

export async function createOrganization(formData: FormData) {
  "use server";

  const raw = {
    name: formData.get("name"),
  };

  const parsed = CreateOrganizationSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.flatten().fieldErrors };
  }

  try {
    const org = await prisma.organization.create({
      data: {
        name: parsed.data.name,
      },
    });

    // Audit Log
    await prisma.auditLog.create({
      data: {
        action: "CREATE_ORGANIZATION",
        entity: "Organization",
        entityId: org.id,
        details: { name: parsed.data.name },
        userId: "current-user", // TODO: real auth
      },
    });

    revalidatePath("/dashboard");
    return { success: true, data: org };
  } catch (error) {
    return { success: false, error: "Fehler beim Erstellen der Organisation" };
  }
}

export async function createRegulation(formData: FormData) {
  "use server";

  const raw = {
    title: formData.get("title"),
    code: formData.get("code"),
    version: formData.get("version"),
    content: formData.get("content"),
    organizationId: formData.get("organizationId"),
  };

  const parsed = CreateRegulationSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.flatten().fieldErrors };
  }

  try {
    const regulation = await prisma.regulation.create({
      data: parsed.data,
    });

    await prisma.auditLog.create({
      data: {
        action: "CREATE_REGULATION",
        entity: "Regulation",
        entityId: regulation.id,
        details: { title: parsed.data.title, code: parsed.data.code },
        userId: "current-user",
      },
    });

    revalidatePath("/regulations");
    revalidatePath("/dashboard");
    return { success: true, data: regulation };
  } catch (error) {
    return { success: false, error: "Fehler beim Anlegen der Regulierung" };
  }
}

export async function logComplianceAction(formData: FormData) {
  "use server";

  const action = formData.get("action") as string;
  const entityId = formData.get("entityId") as string;

  await prisma.auditLog.create({
    data: {
      action,
      entity: "ComplianceAction",
      entityId,
      userId: "current-user",
      details: { source: "server-action" },
    },
  });

  revalidatePath("/audit");
  return { success: true };
}
