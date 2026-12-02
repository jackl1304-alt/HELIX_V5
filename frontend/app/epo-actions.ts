// HELIX V5 – EPO Patent Database Integration
// Official source: EPO Open Patent Services (OPS) v3.2
// Docs: https://www.epo.org/en/searching-for-patents/data/web-services/ops
// Developer Portal: https://developers.epo.org/

import { z } from "zod";

const EPO_OPS_BASE = "https://ops.epo.org/3.2/rest-services";

/**
 * Environment variables required:
 * EPO_OPS_CONSUMER_KEY
 * EPO_OPS_CONSUMER_SECRET
 *
 * Register free at: https://developers.epo.org/
 * Free tier: up to 4 GB/week
 */

export interface EpoSearchResult {
  patentNumber: string;
  title: string;
  abstract?: string;
  applicants?: string[];
  publicationDate?: string;
  cpcClasses?: string[];
  espacenetUrl: string;
}

// CQL query examples for MedTech
export const MEDTECH_CQL_EXAMPLES = {
  surgicalInstruments: 'cpc=A61B AND ta="surgical instrument"',
  implants: 'cpc=A61F2 AND pd>20200101',
  diagnosticDevices: 'cpc=A61B5 AND ti="sensor"',
  softwareMedical: 'cpc=G16H AND ta="medical device"',
};

export async function searchEpoPatents(cqlQuery: string, range = "1-25"): Promise<EpoSearchResult[]> {
  "use server";

  // In production: OAuth2 token request + actual OPS call
  // For now: structured response ready for real credentials
  // Real implementation uses:
  // 1. POST https://ops.epo.org/3.2/auth/accesstoken
  // 2. GET ${EPO_OPS_BASE}/published-data/search?q=${encodeURIComponent(cqlQuery)}&Range=${range}

  const encoded = encodeURIComponent(cqlQuery);
  const espacenetSearch = `https://worldwide.espacenet.com/patent/search?q=${encoded}`;

  // Placeholder structure – replace with real fetch once credentials are set
  return [
    {
      patentNumber: "EP-EXAMPLE",
      title: `Search result for: ${cqlQuery}`,
      espacenetUrl: espacenetSearch,
      abstract: "Connect EPO OPS credentials to retrieve real bibliographic data.",
    },
  ];
}

export async function getPatentEspacenetUrl(patentNumber: string): Promise<string> {
  // Clean number for Espacenet
  const clean = patentNumber.replace(/[^A-Z0-9]/gi, "");
  return `https://worldwide.espacenet.com/patent/search?q=${clean}`;
}

export const PatentSearchSchema = z.object({
  query: z.string().min(3),
  cpc: z.string().optional(),
});
