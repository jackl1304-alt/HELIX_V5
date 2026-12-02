export const WORKFLOW_STATUSES = [
  "Offen",
  "Geplant",
  "In Prüfung",
  "Abgeschlossen",
] as const;

export type WorkflowStatus = (typeof WORKFLOW_STATUSES)[number];

export const STARTER_WORKFLOWS: { name: string; status: WorkflowStatus }[] = [
  { name: "MDR – Technische Dokumentation prüfen", status: "In Prüfung" },
  { name: "ISO 13485 – Internes Audit vorbereiten", status: "Geplant" },
  { name: "PMS – Sicherheitsmeldungen sichten", status: "Offen" },
];
