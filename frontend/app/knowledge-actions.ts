"use server";

import { loadKnowledge } from "@/lib/queries";

export async function getGlobalKnowledgeBase() {
  const knowledge = await loadKnowledge();
  return knowledge.regulations;
}

export async function searchRegulations(query: string) {
  const knowledge = await loadKnowledge(query);
  return knowledge.regulations;
}

export async function getKnowledge(query?: string) {
  return loadKnowledge(query);
}
