import { actorEmail } from "@/lib/actor";
import { prisma } from "@/lib/prisma";

const text = "insensitive" as const;

export async function listOrganizations() {
  return prisma.organization.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });
}

export async function loadDashboard() {
  const email = actorEmail();
  const [regulationCount, workflows, organizationCount, jurisdictionRows, recent, organizations, actor, patentCount, vigilanceCount, caseCount, approvalCount, unreadAlerts] =
    await Promise.all([
      prisma.regulation.count(),
      prisma.workflow.findMany({ select: { status: true } }),
      prisma.organization.count(),
      prisma.regulation.findMany({ distinct: ["jurisdiction"], select: { jurisdiction: true } }),
      prisma.regulation.findMany({
        orderBy: { updatedAt: "desc" },
        take: 6,
        include: { organization: { select: { name: true } } },
      }),
      listOrganizations(),
      prisma.user.findUnique({ where: { email }, select: { id: true, name: true, email: true } }),
      prisma.patentReference.count(),
      prisma.vigilanceReport.count(),
      prisma.caseLaw.count(),
      prisma.approval.count(),
      prisma.alert.count({ where: { user: { email }, readAt: null } }),
    ]);

  return {
    regulationCount,
    workflowCount: workflows.length,
    openWorkflows: workflows.filter((workflow) => workflow.status !== "Abgeschlossen").length,
    organizationCount,
    jurisdictionCount: jurisdictionRows.length,
    recent,
    organizations,
    actor,
    actorEmail: email,
    patentCount,
    vigilanceCount,
    caseCount,
    approvalCount,
    unreadAlerts,
  };
}

export async function listRegulations() {
  return prisma.regulation.findMany({
    orderBy: [{ jurisdiction: "asc" }, { code: "asc" }],
    include: {
      organization: { select: { name: true } },
      _count: { select: { clauses: true } },
    },
  });
}

export async function loadKnowledge(query?: string) {
  const q = query?.trim() ?? "";
  const regulationWhere = q
    ? {
        organizationId: null,
        OR: [
          { title: { contains: q, mode: text } },
          { code: { contains: q, mode: text } },
          { summary: { contains: q, mode: text } },
          { jurisdiction: { contains: q, mode: text } },
        ],
      }
    : { organizationId: null };
  const guidanceWhere = q
    ? {
        OR: [
          { title: { contains: q, mode: text } },
          { reference: { contains: q, mode: text } },
          { summary: { contains: q, mode: text } },
        ],
      }
    : {};
  const pathwayWhere = q
    ? {
        OR: [
          { name: { contains: q, mode: text } },
          { description: { contains: q, mode: text } },
          { jurisdiction: { contains: q, mode: text } },
        ],
      }
    : {};

  const [regulations, guidance, pathways] = await Promise.all([
    prisma.regulation.findMany({
      where: regulationWhere,
      include: {
        clauses: { orderBy: { number: "asc" } },
        standards: { include: { standard: { select: { id: true, number: true } } } },
      },
      orderBy: [{ jurisdiction: "asc" }, { code: "asc" }],
    }),
    prisma.guidanceDocument.findMany({
      where: guidanceWhere,
      orderBy: { reference: "asc" },
    }),
    prisma.approvalPathway.findMany({
      where: pathwayWhere,
      orderBy: [{ jurisdiction: "asc" }, { name: "asc" }],
    }),
  ]);

  return { query: q, regulations, guidance, pathways };
}

export async function listAuditLogs() {
  return prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { user: { select: { name: true, email: true } } },
  });
}

export async function listWorkflows() {
  return prisma.workflow.findMany({
    orderBy: { name: "asc" },
    include: {
      organization: { select: { name: true } },
      standards: { include: { standard: { select: { id: true, number: true, title: true } } } },
    },
  });
}

export async function listStoredPatents() {
  return prisma.patentReference.findMany({
    orderBy: { updatedAt: "desc" },
    take: 25,
  });
}

export async function loadLanding() {
  const [regulations, guidanceCount, pathwayCount, workflowCount, patentCount] = await Promise.all([
    prisma.regulation.findMany({
      where: { organizationId: null },
      orderBy: [{ jurisdiction: "asc" }, { code: "asc" }],
      select: {
        id: true,
        code: true,
        title: true,
        jurisdiction: true,
        officialUrl: true,
        status: true,
      },
    }),
    prisma.guidanceDocument.count(),
    prisma.approvalPathway.count(),
    prisma.workflow.count(),
    prisma.patentReference.count(),
  ]);

  return {
    regulations,
    guidanceCount,
    pathwayCount,
    workflowCount,
    patentCount,
    jurisdictions: new Set(regulations.map((regulation) => regulation.jurisdiction)).size,
  };
}
