import { realRegulations } from "@/../../backend/real-regulations-seed"; // adjust path as needed

// In a real seed script or Server Action for global knowledge:
export async function getGlobalKnowledgeBase() {
  "use server";
  // In production this comes from Prisma:
  // return await prisma.regulation.findMany({ where: { organizationId: null }, include: { clauses: true } });
  return realRegulations;
}

export async function searchRegulations(query: string) {
  "use server";
  const q = query.toLowerCase();
  return realRegulations.filter(
    (r) =>
      r.title.toLowerCase().includes(q) ||
      r.code.toLowerCase().includes(q) ||
      r.summary.toLowerCase().includes(q)
  );
}
