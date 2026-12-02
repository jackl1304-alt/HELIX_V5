import { prisma } from "@/lib/prisma";

export type SearchHit = {
  kind: string;
  id: string;
  title: string;
  snippet: string;
  href: string;
};

function plain(query: string): string {
  return query.replace(/[^\p{L}\p{N}\s-]+/gu, " ").replace(/\s+/g, " ").trim().slice(0, 160);
}

function like(query: string): string {
  return `%${query.replace(/[%_]/g, "")}%`;
}

const STOP = new Set([
  "welche", "welcher", "welches", "dieser", "diese", "dieses", "einer", "eine", "einem", "einen",
  "und", "oder", "der", "die", "das", "den", "dem", "des", "ein", "ist", "sind", "hat", "haben",
  "mit", "von", "vom", "für", "auf", "aus", "nach", "bei", "als", "auch", "nicht", "nur", "wie",
  "was", "wer", "wann", "warum", "im", "in", "am", "an", "zu", "zur", "zum", "über", "durch",
  "kann", "muss", "dass", "sich", "wird", "werden", "fall",
]);

function orQuery(query: string): string {
  const words = query
    .toLowerCase()
    .split(" ")
    .map((word) => word.replace(/[^a-z0-9äöüß]+/gi, ""))
    .filter((word) => word.length >= 4 && !STOP.has(word));
  return [...new Set(words)].slice(0, 8).join(" | ") || "zzzznotoken";
}

export async function globalSearch(raw: string): Promise<SearchHit[]> {
  const query = plain(raw);
  if (query.length < 2) return [];
  const pattern = like(query);
  const terms = orQuery(query);
  try {
    return await prisma.$queryRaw<SearchHit[]>`
      SELECT kind, id, title, snippet, href FROM (
        SELECT 'Regulierung' AS kind, id, title, left(summary, 220) AS snippet, '/knowledge' AS href,
          ts_rank(to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(code, '') || ' ' || coalesce(summary, '')), to_tsquery('simple', ${terms})) AS rank
        FROM "Regulation"
        WHERE to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(code, '') || ' ' || coalesce(summary, ''))
              @@ to_tsquery('simple', ${terms})
           OR title ILIKE ${pattern} OR code ILIKE ${pattern} OR summary ILIKE ${pattern}
        UNION ALL
        SELECT 'Rechtsprechung', id, title, left(summary, 220), '/cases/' || id,
          ts_rank(to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(summary, '') || ' ' || coalesce(court, '') || ' ' || coalesce(citation, '') || ' ' || coalesce(parties, '')), to_tsquery('simple', ${terms}))
        FROM "CaseLaw"
        WHERE to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(summary, '') || ' ' || coalesce(court, '') || ' ' || coalesce(citation, '') || ' ' || coalesce(parties, ''))
              @@ to_tsquery('simple', ${terms})
           OR title ILIKE ${pattern} OR summary ILIKE ${pattern} OR coalesce(citation, '') ILIKE ${pattern} OR coalesce(parties, '') ILIKE ${pattern}
        UNION ALL
        SELECT 'Vigilanz', id, title, left(summary, 220), '/vigilance/' || id,
          ts_rank(to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(summary, '') || ' ' || coalesce("deviceName", '') || ' ' || coalesce("externalId", '')), to_tsquery('simple', ${terms}))
        FROM "VigilanceReport"
        WHERE to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(summary, '') || ' ' || coalesce("deviceName", '') || ' ' || coalesce("externalId", ''))
              @@ to_tsquery('simple', ${terms})
           OR title ILIKE ${pattern} OR summary ILIKE ${pattern} OR "deviceName" ILIKE ${pattern} OR "externalId" ILIKE ${pattern}
        UNION ALL
        SELECT 'Norm', id, number || ' ' || title, left(summary, 220), '/standards/' || id,
          ts_rank(to_tsvector('simple', coalesce(number, '') || ' ' || coalesce(title, '') || ' ' || coalesce(summary, '') || ' ' || coalesce(edition, '') || ' ' || coalesce("ojReference", '') || ' ' || coalesce("fdaRecognition", '')), to_tsquery('simple', ${terms}))
        FROM "Standard"
        WHERE to_tsvector('simple', coalesce(number, '') || ' ' || coalesce(title, '') || ' ' || coalesce(summary, '') || ' ' || coalesce(edition, '') || ' ' || coalesce("ojReference", '') || ' ' || coalesce("fdaRecognition", ''))
              @@ to_tsquery('simple', ${terms})
           OR number ILIKE ${pattern} OR title ILIKE ${pattern} OR summary ILIKE ${pattern} OR edition ILIKE ${pattern}
        UNION ALL
        SELECT 'Patent', id, title, left(coalesce(abstract, summary), 220), '/patents',
          ts_rank(to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(summary, '') || ' ' || coalesce(abstract, '') || ' ' || coalesce("patentNumber", '')), to_tsquery('simple', ${terms}))
        FROM "PatentReference"
        WHERE to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(summary, '') || ' ' || coalesce(abstract, '') || ' ' || coalesce("patentNumber", ''))
              @@ to_tsquery('simple', ${terms})
           OR title ILIKE ${pattern} OR coalesce("patentNumber", '') ILIKE ${pattern} OR summary ILIKE ${pattern}
      ) hits
      ORDER BY rank DESC
      LIMIT 20
    `;
  } catch (error) {
    console.error(error);
    return [];
  }
}
