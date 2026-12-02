"use server";

import { revalidatePath } from "next/cache";
import type { EpoSearchResponse, EpoSearchResult } from "@/lib/epo";
import { currentAccess } from "@/lib/access";
import { searchEpoOps } from "@/lib/epo";
import { prisma } from "@/lib/prisma";

async function storePatentResults(results: EpoSearchResult[]): Promise<number> {
  let stored = 0;
  for (const result of results) {
    if (!result.patentNumber) continue;
    const publicationDate = result.publicationDate ? new Date(`${result.publicationDate}T00:00:00.000Z`) : null;
    const data = {
      title: result.title || result.patentNumber,
      jurisdiction: result.patentNumber.slice(0, 2) || "EP",
      officialUrl: result.espacenetUrl,
      abstract: result.abstract ?? null,
      applicants: result.applicants,
      inventors: result.inventors,
      cpcClasses: result.cpcClasses,
      publicationDate: publicationDate && !Number.isNaN(publicationDate.getTime()) ? publicationDate : null,
      summary: result.abstract?.slice(0, 4000) || "Bibliografische Daten aus EPO OPS.",
      source: "EPO-OPS",
    };
    const existing = await prisma.patentReference.findFirst({
      where: { patentNumber: result.patentNumber },
    });
    if (existing) {
      await prisma.patentReference.update({ where: { id: existing.id }, data });
    } else {
      await prisma.patentReference.create({
        data: { ...data, patentNumber: result.patentNumber },
      });
    }
    stored += 1;
  }
  return stored;
}

export async function searchEpoPatents(cqlQuery: string, range = "1-10"): Promise<EpoSearchResponse> {
  const response = await searchEpoOps(cqlQuery, range);
  if (response.source !== "epo-ops" || response.results.length === 0) {
    return { ...response, stored: 0 };
  }

  const access = await currentAccess();
  if (!access.canWrite) {
    return {
      ...response,
      stored: 0,
      message: [response.message, "Leser sehen die Treffer, speichern sie aber nicht."].filter(Boolean).join(" "),
    };
  }

  try {
    const stored = await storePatentResults(response.results);
    revalidatePath("/patents");
    revalidatePath("/dashboard");
    return { ...response, stored };
  } catch (error) {
    console.error(error);
    return {
      ...response,
      stored: 0,
      message: [response.message, "Treffer konnten nicht in der Datenbank gespeichert werden."]
        .filter(Boolean)
        .join(" "),
    };
  }
}
