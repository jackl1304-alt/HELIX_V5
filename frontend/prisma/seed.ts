import bcrypt from "bcryptjs";
import { config as loadEnv } from "dotenv";
import { resolve } from "node:path";
import { STARTER_WORKFLOWS } from "../lib/workflow";
import { seedPlatform } from "./platform-seed";
import { seedStandards } from "./standards-seed";
import {
  realApprovalPathways,
  realGuidanceDocuments,
  realRegulations,
} from "../../backend/real-regulations-seed";

loadEnv({ path: resolve(process.cwd(), ".env") });

type SeedRegulation = {
  title: string;
  code: string;
  version: string;
  jurisdiction: string;
  officialUrl: string;
  eliOrIdentifier?: string;
  effectiveDate?: Date;
  status?: string;
  summary: string;
  fullTextExcerpt?: string;
  sourceCitation: string;
  clauses?: {
    number: string;
    title: string;
    content: string;
    officialReference?: string;
  }[];
};

async function main() {
  const { PrismaClient } = await import("@prisma/client");
  const prisma = new PrismaClient();

  try {
    const email = process.env.HELIX_ACTOR_EMAIL?.trim() || "marco@helix.local";
    const passwordHash = await bcrypt.hash("helix-local", 10);
    const user = await prisma.user.upsert({
      where: { email },
      update: { name: "Marco", passwordHash },
      create: { email, name: "Marco", passwordHash },
    });

    let organization = await prisma.organization.findFirst({ where: { name: "HELIX Demo" } });
    if (!organization) {
      organization = await prisma.organization.create({
        data: {
          name: "HELIX Demo",
          members: { create: { role: "ADMIN", userId: user.id } },
        },
      });
    } else {
      await prisma.membership.upsert({
        where: { userId_organizationId: { userId: user.id, organizationId: organization.id } },
        update: { role: "ADMIN" },
        create: { role: "ADMIN", userId: user.id, organizationId: organization.id },
      });
    }

    const viewer = await prisma.user.upsert({
      where: { email: "viewer@helix.local" },
      update: { name: "Leser", passwordHash },
      create: { email: "viewer@helix.local", name: "Leser", passwordHash },
    });
    await prisma.membership.upsert({
      where: { userId_organizationId: { userId: viewer.id, organizationId: organization.id } },
      update: { role: "VIEWER" },
      create: { role: "VIEWER", userId: viewer.id, organizationId: organization.id },
    });

    for (const entry of realRegulations as SeedRegulation[]) {
      const clauses = (entry.clauses ?? []).map((clause) => ({
        number: clause.number,
        title: clause.title,
        content: clause.content,
        officialReference: clause.officialReference ?? null,
      }));
      const data = {
        title: entry.title,
        version: entry.version,
        jurisdiction: entry.jurisdiction,
        officialUrl: entry.officialUrl,
        eliOrIdentifier: entry.eliOrIdentifier ?? null,
        effectiveDate: entry.effectiveDate ?? null,
        status: entry.status ?? "In force",
        summary: entry.summary,
        fullTextExcerpt: entry.fullTextExcerpt ?? null,
        sourceCitation: entry.sourceCitation,
        organizationId: null,
      };
      const existing = await prisma.regulation.findFirst({
        where: { code: entry.code, organizationId: null },
      });
      if (existing) {
        await prisma.clause.deleteMany({ where: { regulationId: existing.id } });
        await prisma.regulation.update({
          where: { id: existing.id },
          data: { ...data, clauses: { create: clauses } },
        });
      } else {
        await prisma.regulation.create({
          data: { ...data, code: entry.code, clauses: { create: clauses } },
        });
      }
    }

    for (const document of realGuidanceDocuments) {
      const data = {
        title: document.title,
        jurisdiction: document.jurisdiction,
        officialUrl: document.officialUrl,
        publicationDate: document.publicationDate ?? null,
        summary: document.summary,
        relatedTo: document.relatedTo ?? null,
      };
      const existing = await prisma.guidanceDocument.findFirst({ where: { reference: document.reference } });
      if (existing) {
        await prisma.guidanceDocument.update({ where: { id: existing.id }, data });
      } else {
        await prisma.guidanceDocument.create({ data: { ...data, reference: document.reference } });
      }
    }

    for (const pathway of realApprovalPathways) {
      const data = {
        jurisdiction: pathway.jurisdiction,
        description: pathway.description,
        officialUrl: pathway.officialUrl,
        typicalTimeline: pathway.typicalTimeline ?? null,
      };
      const existing = await prisma.approvalPathway.findFirst({ where: { name: pathway.name } });
      if (existing) {
        await prisma.approvalPathway.update({ where: { id: existing.id }, data });
      } else {
        await prisma.approvalPathway.create({ data: { ...data, name: pathway.name } });
      }
    }

    const workflowCount = await prisma.workflow.count({ where: { organizationId: organization.id } });
    if (workflowCount === 0) {
      await prisma.workflow.createMany({
        data: STARTER_WORKFLOWS.map((workflow) => ({
          name: workflow.name,
          status: workflow.status,
          organizationId: organization.id,
        })),
      });
    }

    const seeded = await prisma.auditLog.findFirst({
      where: { action: "SEED_KNOWLEDGE_BASE", entityId: "global" },
    });
    if (!seeded) {
      await prisma.auditLog.create({
        data: {
          action: "SEED_KNOWLEDGE_BASE",
          entity: "Regulation",
          entityId: "global",
          details: { regulations: realRegulations.length, guidance: realGuidanceDocuments.length },
          userId: user.id,
        },
      });
    }

    await seedPlatform(prisma, organization.id, user.id);
    await seedStandards(prisma);

    const [regulations, guidance, pathways, workflows] = await Promise.all([
      prisma.regulation.count({ where: { organizationId: null } }),
      prisma.guidanceDocument.count(),
      prisma.approvalPathway.count(),
      prisma.workflow.count({ where: { organizationId: organization.id } }),
    ]);
    console.log(
      `Seed fertig: ${regulations} Regularien, ${guidance} Guidance, ${pathways} Zulassungswege, ${workflows} Workflows, Benutzer ${user.email}.`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
