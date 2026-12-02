import { prisma } from "@/lib/prisma";
import { notifyUsers } from "@/lib/alerts";

type MaudeDevice = {
  generic_name?: string;
  brand_name?: string;
  manufacturer_d_name?: string;
};

type MaudeResult = {
  report_number?: string;
  date_received?: string;
  event_type?: string;
  device?: MaudeDevice[];
  mdr_text?: { text?: string }[];
};

export type MaudeSyncResult = {
  ok: boolean;
  imported: number;
  message: string;
};

function opsDate(raw: string | undefined): Date | null {
  if (!raw || !/^\d{8}$/.test(raw)) return null;
  return new Date(Date.UTC(Number(raw.slice(0, 4)), Number(raw.slice(4, 6)) - 1, Number(raw.slice(6, 8))));
}

function searchExpression(query: string): string {
  const q = query.trim();
  if (q.includes(":")) return q;
  return `device.generic_name:${q}`;
}

export async function syncMaude(query: string): Promise<MaudeSyncResult> {
  const expression = searchExpression(query || "infusion pump");
  const url = new URL("https://api.fda.gov/device/event.json");
  url.searchParams.set("search", expression);
  url.searchParams.set("limit", "8");
  const apiKey = process.env.OPENFDA_API_KEY?.trim();
  if (apiKey) url.searchParams.set("api_key", apiKey);

  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(12_000) });
    if (response.status === 404) {
      return { ok: true, imported: 0, message: "openFDA hat zu dieser Suche keine MAUDE-Treffer." };
    }
    if (!response.ok) {
      return {
        ok: false,
        imported: 0,
        message: `openFDA antwortet mit HTTP ${response.status}. Es bleiben die gespeicherten Meldungen.`,
      };
    }
    const payload = (await response.json()) as { results?: MaudeResult[] };
    let imported = 0;
    for (const result of payload.results ?? []) {
      const externalId = result.report_number?.trim();
      if (!externalId) continue;
      const device = result.device?.[0];
      const summary = (result.mdr_text ?? [])
        .map((part) => part.text?.trim() ?? "")
        .filter(Boolean)
        .join("\n")
        .slice(0, 4000);
      const title = device?.brand_name?.trim() || device?.generic_name?.trim() || externalId;
      const data = {
        title,
        deviceName: device?.generic_name?.trim() || title,
        manufacturer: device?.manufacturer_d_name?.trim() || null,
        eventType: result.event_type?.trim() || "Unknown",
        jurisdiction: "USA",
        reportDate: opsDate(result.date_received),
        severity: result.event_type?.trim() || "Unknown",
        summary: summary || "MAUDE-Bericht ohne Textauszug.",
        officialUrl: `https://api.fda.gov/device/event.json?search=${encodeURIComponent(`report_number:"${externalId}"`)}`,
      };
      const existing = await prisma.vigilanceReport.findUnique({
        where: { source_externalId: { source: "MAUDE", externalId } },
      });
      if (existing) {
        await prisma.vigilanceReport.update({ where: { id: existing.id }, data });
      } else {
        await prisma.vigilanceReport.create({ data: { ...data, source: "MAUDE", externalId } });
        imported += 1;
      }
    }
    if (imported > 0) {
      await notifyUsers({
        title: `${imported} neue MAUDE-Meldungen`,
        body: `openFDA-Suche „${expression}“ hat ${imported} neue Berichte gespeichert.`,
        kind: "VIGILANCE",
        href: "/vigilance",
      });
    }
    return {
      ok: true,
      imported,
      message: imported > 0 ? `${imported} neue MAUDE-Berichte von openFDA gespeichert.` : "openFDA erreicht. Keine neuen Berichte.",
    };
  } catch (error) {
    console.error(error);
    return {
      ok: false,
      imported: 0,
      message: "openFDA ist nicht erreichbar. Angezeigt werden die gespeicherten Meldungen, einschließlich der gesäten MAUDE-Berichte.",
    };
  }
}
