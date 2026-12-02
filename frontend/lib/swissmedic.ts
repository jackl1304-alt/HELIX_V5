import { notifyUsers } from "@/lib/alerts";
import { prisma } from "@/lib/prisma";

const EXPORT_URL =
  "https://fsca.swissmedic.ch/mep/api/publications/export?direction=DESC&onlyUpdates=false&sortingProperty=PUBLICATION_DATE";

export type SwissmedicSyncResult = {
  ok: boolean;
  imported: number;
  message: string;
};

type Row = Record<string, string>;

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char === '"') {
        if (text[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else {
          quoted = false;
        }
      } else {
        cell += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (char !== "\r") {
      cell += char;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function records(csv: string): Row[] {
  const table = parseCsv(csv).filter((row) => row.some((cell) => cell.trim()));
  const headerIndex = table.findIndex((row) => row[0]?.trim() === "swissmedicRef");
  if (headerIndex < 0) return [];
  const header = table[headerIndex].map((cell) => cell.trim());
  return table.slice(headerIndex + 1).map((row) => {
    const record: Row = {};
    header.forEach((key, index) => {
      record[key] = row[index]?.trim() ?? "";
    });
    return record;
  });
}

export async function syncSwissmedic(): Promise<SwissmedicSyncResult> {
  try {
    const response = await fetch(EXPORT_URL, {
      cache: "no-store",
      headers: { Accept: "text/csv" },
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok) {
      return {
        ok: false,
        imported: 0,
        message: `Swissmedic antwortet mit HTTP ${response.status}. Es bleiben die gespeicherten FSCA.`,
      };
    }
    const seen = new Set<string>();
    let imported = 0;
    for (const row of records(await response.text())) {
      const externalId = row.swissmedicRef;
      if (!externalId || seen.has(externalId)) continue;
      seen.add(externalId);
      if (seen.size > 12) break;
      const title = row.tradename || externalId;
      const data = {
        title,
        deviceName: row.description || title,
        manufacturer: row.manufacturer || null,
        eventType: "Field safety corrective action",
        jurisdiction: "CH",
        reportDate: row.publicationDate ? new Date(`${row.publicationDate}T00:00:00.000Z`) : null,
        severity: "FSCA",
        summary: [
          `Swissmedic-FSCA ${externalId}, veröffentlicht am ${row.publicationDate || "ohne Datum"}.`,
          row.manufacturer ? `Hersteller: ${row.manufacturer}.` : "",
          row.description ? `Produktgruppe: ${row.description}.` : "",
          row.model ? `Modell: ${row.model}.` : "",
          row.reason ? `Status der Veröffentlichung: ${row.reason}.` : "",
          "Der Feldnachrichten-Text bleibt beim Hersteller und auf der Swissmedic-Seite.",
        ]
          .filter(Boolean)
          .join(" "),
        officialUrl: row.directLink || `https://fsca.swissmedic.ch/mep/#?q=${encodeURIComponent(externalId)}`,
      };
      const existing = await prisma.vigilanceReport.findUnique({
        where: { source_externalId: { source: "SWISSMEDIC", externalId } },
      });
      if (existing) {
        await prisma.vigilanceReport.update({ where: { id: existing.id }, data });
      } else {
        await prisma.vigilanceReport.create({ data: { ...data, source: "SWISSMEDIC", externalId } });
        imported += 1;
      }
    }
    if (imported > 0) {
      await notifyUsers({
        title: `${imported} neue Swissmedic-FSCA`,
        body: "Die öffentliche FSCA-Liste von Swissmedic hat neue Einträge geliefert.",
        kind: "VIGILANCE",
        href: "/vigilance?source=SWISSMEDIC",
      });
    }
    return {
      ok: true,
      imported,
      message:
        imported > 0
          ? `${imported} neue Swissmedic-FSCA gespeichert.`
          : "Swissmedic-Liste erreicht. Keine neuen FSCA.",
    };
  } catch (error) {
    console.error(error);
    return {
      ok: false,
      imported: 0,
      message: "Die Swissmedic-Liste ist nicht erreichbar. Angezeigt werden die gespeicherten FSCA.",
    };
  }
}
