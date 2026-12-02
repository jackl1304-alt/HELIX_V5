/**
 * EPO Open Patent Services (OPS) v3.2
 * Docs: https://www.epo.org/en/searching-for-patents/data/web-services/ops
 * Register: https://developers.epo.org/
 *
 * Ohne EPO_OPS_CONSUMER_KEY und EPO_OPS_CONSUMER_SECRET liefert die Suche
 * einen Fallback mit Espacenet-Link und holt keine bibliografischen Daten.
 */

const EPO_OPS_BASE = "https://ops.epo.org/3.2";

export const MEDTECH_CQL_EXAMPLES = {
  surgicalInstruments: 'cpc=A61B AND ta="surgical instrument"',
  implants: "cpc=A61F2 AND pd>20200101",
  diagnosticDevices: 'cpc=A61B5 AND ti="sensor"',
  softwareMedical: 'cpc=G16H AND ta="medical device"',
} as const;

export interface EpoSearchResult {
  patentNumber: string;
  title: string;
  abstract?: string;
  applicants: string[];
  inventors: string[];
  publicationDate?: string;
  cpcClasses: string[];
  espacenetUrl: string;
}

export interface EpoSearchResponse {
  source: "epo-ops" | "fallback";
  message?: string;
  espacenetUrl: string;
  totalCount?: number;
  results: EpoSearchResult[];
  stored?: number;
}

type JsonRecord = Record<string, unknown>;

let tokenCache: { token: string; expiresAt: number } | null = null;

export function epoCredentialsConfigured(): boolean {
  return Boolean(process.env.EPO_OPS_CONSUMER_KEY?.trim() && process.env.EPO_OPS_CONSUMER_SECRET?.trim());
}

export function espacenetSearchUrl(cql: string): string {
  return `https://worldwide.espacenet.com/patent/search?q=${encodeURIComponent(cql)}`;
}

export function espacenetPublicationUrl(country: string, number: string): string {
  const clean = `${country}${number}`.replace(/[^A-Za-z0-9]/g, "");
  return `https://worldwide.espacenet.com/patent/search?q=${encodeURIComponent(`pn=${clean}`)}`;
}

function fallback(cql: string, message: string): EpoSearchResponse {
  return {
    source: "fallback",
    message,
    espacenetUrl: espacenetSearchUrl(cql),
    results: [],
    stored: 0,
  };
}

function asArray(value: unknown): unknown[] {
  if (value == null) return [];
  return Array.isArray(value) ? value : [value];
}

function isRecord(value: unknown): value is JsonRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function val(node: unknown): string {
  if (node == null) return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(val).filter(Boolean).join(" ");
  if (isRecord(node)) {
    if ("$" in node) return val(node.$);
    if ("name" in node) return val(node.name);
  }
  return "";
}

function dig(obj: unknown, ...keys: string[]): unknown {
  let current = obj;
  for (const key of keys) {
    if (!isRecord(current)) return undefined;
    current = current[key];
  }
  return current;
}

function unique(values: string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

function formatOpsDate(raw: string): string | undefined {
  if (!/^\d{8}$/.test(raw)) return undefined;
  return `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`;
}

function partyNames(nodes: unknown[], namePath: string[]): string[] {
  const records = nodes.filter(isRecord);
  const epodoc = records.filter((node) => node["@data-format"] === "epodoc");
  const chosen = epodoc.length > 0 ? epodoc : records;
  return unique(chosen.map((node) => val(dig(node, ...namePath))));
}

function cpcCode(node: JsonRecord): string {
  const section = val(node.section);
  const klass = val(node.class);
  const subclass = val(node.subclass);
  const main = val(node["main-group"]);
  const sub = val(node.subgroup);
  if (!section || !klass || !subclass || !main) return "";
  return sub ? `${section}${klass}${subclass}${main}/${sub}` : `${section}${klass}${subclass}${main}`;
}

function preferredTitle(titles: unknown[]): string {
  const records = titles.filter(isRecord);
  const german = records.find((title) => title["@lang"] === "de");
  const english = records.find((title) => title["@lang"] === "en");
  return val(german ?? english ?? records[0] ?? titles[0]);
}

export function parseEpoSearchPayload(payload: unknown): { totalCount: number; results: EpoSearchResult[] } {
  const root = dig(payload, "ops:world-patent-data", "ops:biblio-search");
  const totalCount = Number(isRecord(root) ? root["@total-result-count"] : 0) || 0;
  const documents = asArray(dig(root, "ops:search-result", "exchange-documents")).flatMap((entry) =>
    asArray(isRecord(entry) ? entry["exchange-document"] : undefined),
  );

  const results: EpoSearchResult[] = [];
  for (const document of documents) {
    if (!isRecord(document)) continue;
    const biblio = isRecord(document["bibliographic-data"]) ? document["bibliographic-data"] : {};
    const publicationIds = asArray(dig(biblio, "publication-reference", "document-id")).filter(isRecord);
    const docdb =
      publicationIds.find((id) => id["@document-id-type"] === "docdb") ?? publicationIds[0];
    const country = val(document["@country"]) || val(docdb?.country);
    const number = val(document["@doc-number"]) || val(docdb?.["doc-number"]);
    const kind = val(document["@kind"]) || val(docdb?.kind);
    if (!country || !number) continue;

    const dateRaw = publicationIds.map((id) => val(id.date)).find((date) => /^\d{8}$/.test(date));
    const abstracts = asArray(document.abstract).filter(isRecord);
    const abstractNode =
      abstracts.find((entry) => entry["@lang"] === "de") ??
      abstracts.find((entry) => entry["@lang"] === "en") ??
      abstracts[0];
    const abstract = asArray(abstractNode?.p).map(val).filter(Boolean).join("\n");
    const patentNumber = `${country}${number}${kind}`;
    const title = preferredTitle(asArray(biblio["invention-title"])) || patentNumber;

    results.push({
      patentNumber,
      title,
      abstract: abstract || undefined,
      applicants: partyNames(asArray(dig(biblio, "parties", "applicants", "applicant")), [
        "applicant-name",
        "name",
      ]),
      inventors: partyNames(asArray(dig(biblio, "parties", "inventors", "inventor")), [
        "inventor-name",
        "name",
      ]),
      publicationDate: dateRaw ? formatOpsDate(dateRaw) : undefined,
      cpcClasses: unique(
        asArray(dig(biblio, "patent-classifications", "patent-classification"))
          .filter(isRecord)
          .map(cpcCode),
      ),
      espacenetUrl: espacenetPublicationUrl(country, number),
    });
  }

  return { totalCount, results };
}

function sanitizeRange(range: string): string {
  const match = /^(\d{1,4})-(\d{1,4})$/.exec(range.trim());
  if (!match) return "1-10";
  const begin = Math.max(1, Number(match[1]));
  const end = Math.min(begin + 24, Math.max(begin, Number(match[2])));
  return `${begin}-${end}`;
}

async function getAccessToken(key: string, secret: string): Promise<string> {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 15_000) return tokenCache.token;

  const credentials = Buffer.from(`${key}:${secret}`).toString("base64");
  const response = await fetch(`${EPO_OPS_BASE}/auth/accesstoken`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });

  if (!response.ok) {
    const detail = (await response.text()).slice(0, 180);
    throw new Error(`EPO OPS Auth HTTP ${response.status}${detail ? `: ${detail}` : ""}`);
  }

  const body = (await response.json()) as { access_token?: string; expires_in?: string | number };
  if (!body.access_token) throw new Error("EPO OPS hat kein Access Token geliefert.");
  const expiresIn = Number(body.expires_in ?? 1200);
  tokenCache = {
    token: body.access_token,
    expiresAt: Date.now() + (Number.isFinite(expiresIn) ? expiresIn : 1200) * 1000,
  };
  return body.access_token;
}

export async function searchEpoOps(cqlQuery: string, range = "1-10"): Promise<EpoSearchResponse> {
  const cql = cqlQuery.trim();
  if (cql.length < 3) {
    return fallback(cql, "Die Suchanfrage braucht mindestens 3 Zeichen.");
  }
  if (cql.length > 500) {
    return fallback(cql.slice(0, 500), "Die Suchanfrage ist zu lang.");
  }

  const key = process.env.EPO_OPS_CONSUMER_KEY?.trim();
  const secret = process.env.EPO_OPS_CONSUMER_SECRET?.trim();
  if (!key || !secret) {
    return fallback(
      cql,
      "EPO OPS ist nicht konfiguriert (EPO_OPS_CONSUMER_KEY / EPO_OPS_CONSUMER_SECRET). Die Anfrage kann in Espacenet geöffnet werden. Bibliografische Daten erscheinen, sobald die Schlüssel gesetzt sind.",
    );
  }

  try {
    const token = await getAccessToken(key, secret);
    const safeRange = sanitizeRange(range);
    const response = await fetch(
      `${EPO_OPS_BASE}/rest-services/published-data/search/biblio?q=${encodeURIComponent(cql)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          "X-OPS-Range": safeRange,
        },
        cache: "no-store",
        signal: AbortSignal.timeout(20_000),
      },
    );

    if (response.status === 404) {
      return {
        source: "epo-ops",
        message: "Keine Treffer bei EPO OPS.",
        espacenetUrl: espacenetSearchUrl(cql),
        totalCount: 0,
        results: [],
      };
    }

    if (!response.ok) {
      const detail = (await response.text()).slice(0, 180);
      return fallback(
        cql,
        `EPO OPS hat mit HTTP ${response.status} geantwortet. Espacenet bleibt als Ausweichsuche verfügbar.${detail ? ` ${detail}` : ""}`,
      );
    }

    const payload: unknown = await response.json();
    const parsed = parseEpoSearchPayload(payload);
    if (parsed.results.length === 0 && parsed.totalCount > 0) {
      console.error("EPO OPS Antwort ohne lesbare Dokumente", JSON.stringify(payload).slice(0, 500));
      return {
        source: "epo-ops",
        message: `EPO OPS meldet ${parsed.totalCount} Treffer, die Antwort konnte aber nicht gelesen werden.`,
        espacenetUrl: espacenetSearchUrl(cql),
        totalCount: parsed.totalCount,
        results: [],
      };
    }

    return {
      source: "epo-ops",
      message: parsed.results.length === 0 ? "Keine Treffer bei EPO OPS." : undefined,
      espacenetUrl: espacenetSearchUrl(cql),
      totalCount: parsed.totalCount,
      results: parsed.results,
    };
  } catch (error) {
    console.error(error);
    const detail = error instanceof Error ? error.message : "Unbekannter Fehler";
    return fallback(cql, `EPO OPS ist gerade nicht erreichbar. Espacenet bleibt verfügbar. ${detail}`);
  }
}
