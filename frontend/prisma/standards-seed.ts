import type { PrismaClient } from "@prisma/client";

const standards = [
  {
    number: "ISO 13485",
    title: "Medical devices — Quality management systems — Requirements for regulatory purposes",
    edition: "2016, EN ISO 13485:2016/AC:2018 und A11:2021",
    body: "ISO",
    harmonisationMdr: "Harmonisiert",
    harmonisationIvdr: "Harmonisiert",
    ojReference:
      "MDR: Durchführungsbeschluss (EU) 2022/6 vom 4. Januar 2022, ABl. L 1 vom 5.1.2022, Eintrag in Beschluss (EU) 2021/1182. IVDR: Durchführungsbeschluss (EU) 2022/729 vom 11. Mai 2022, ABl. L 135 vom 12.5.2022, Eintrag 7 in Beschluss (EU) 2021/1195.",
    fdaRecognition:
      "Keine Recognition Number. ISO 13485:2016 ist in 21 CFR Part 820 (Quality Management System Regulation) durch Verweis eingebunden, wirksam seit 2. Februar 2026.",
    officialUrl: "https://www.iso.org/standard/59752.html",
    summary:
      "Qualitätsmanagementsystem für Medizinprodukte über den Lebenszyklus. Die EN-Fassung mit AC:2018 und A11:2021 ist unter MDR und IVDR im Amtsblatt zitiert und begründet die Vermutung der Konformität nur für die dort abgedeckten Anforderungen.",
    regulations: ["EU 2017/745", "EU 2017/746", "21 CFR 820", "MedDO SR 812.213", "ISO 13485:2016"],
    workflows: ["ISO 13485 – Internes Audit vorbereiten", "MDR – Technische Dokumentation prüfen"],
  },
  {
    number: "ISO 14971",
    title: "Medical devices — Application of risk management to medical devices",
    edition: "2019, EN ISO 14971:2019/A11:2021",
    body: "ISO",
    harmonisationMdr: "Harmonisiert",
    harmonisationIvdr: "Harmonisiert",
    ojReference:
      "MDR: Durchführungsbeschluss (EU) 2022/757 vom 11. Mai 2022, ABl. L 138 vom 17.5.2022, Eintrag in Beschluss (EU) 2021/1182. IVDR: Durchführungsbeschluss (EU) 2022/729 vom 11. Mai 2022, ABl. L 135 vom 12.5.2022, Eintrag 10 in Beschluss (EU) 2021/1195.",
    fdaRecognition:
      "Recognition Number 5-125, ISO 14971 Third Edition 2019-12, vollständige Anerkennung, Recognition List 053. Identische Übernahme ANSI AAMI ISO 14971:2019.",
    officialUrl: "https://www.iso.org/standard/72704.html",
    summary:
      "Risikomanagementprozess für Medizinprodukte und IVD über den gesamten Lebenszyklus. Die Norm legt keine akzeptablen Restrisiken fest. Die FDA-Anerkennung gilt für die Ausgabe 2019.",
    regulations: ["EU 2017/745", "EU 2017/746", "MedDO SR 812.213", "IvDO SR 812.219", "ISO 14971:2019"],
    workflows: ["ISO 13485 – Internes Audit vorbereiten", "MDR – Technische Dokumentation prüfen", "PMS – Sicherheitsmeldungen sichten"],
  },
  {
    number: "IEC 62304",
    title: "Medical device software — Software life cycle processes",
    edition: "2006, Amendment 1, konsolidiert 2015",
    body: "IEC",
    harmonisationMdr: "Nicht im Amtsblatt",
    harmonisationIvdr: "Nicht im Amtsblatt",
    ojReference: null,
    fdaRecognition:
      "Recognition Number 13-79, IEC 62304 Edition 1.1 2015-06, vollständige Anerkennung. Dieselbe Anerkennung umfasst ANSI AAMI IEC 62304:2006/A1:2016.",
    officialUrl: "https://webstore.iec.ch/en/publication/22794",
    summary:
      "Lebenszyklusprozesse für Medizinproduktesoftware, einschliesslich der Sicherheitsklassifizierung. Die Norm ist Stand der Technik, ihre Referenz ist unter MDR und IVDR nicht im Amtsblatt veröffentlicht.",
    regulations: ["EU 2017/745", "EU 2017/746", "IEC 62304:2006"],
    workflows: ["MDR – Technische Dokumentation prüfen"],
  },
  {
    number: "IEC 60601-1",
    title: "Medical electrical equipment — Part 1: General requirements for basic safety and essential performance",
    edition: "EN 60601-1:2006 mit A13:2024; IEC Edition 3.2 2020",
    body: "IEC",
    harmonisationMdr: "Harmonisiert",
    harmonisationIvdr: "Nicht im Amtsblatt",
    ojReference:
      "MDR: EN 60601-1:2006 einschliesslich A13:2024, aufgenommen mit dem Durchführungsbeschluss (EU) 2026/1231 vom 11. Juni 2026, veröffentlicht im Amtsblatt am 17. Juni 2026, als Änderung des Beschlusses (EU) 2021/1182.",
    fdaRecognition:
      "Recognition Number 19-49, IEC 60601-1 Edition 3.2 2020-08, vollständige Anerkennung nur mit den US-Abweichungen in ANSI AAMI ES60601-1 (Recognition 19-46).",
    officialUrl: "https://webstore.iec.ch/en/publication/67497",
    summary:
      "Basisnorm für die grundlegende Sicherheit und die wesentlichen Leistungsmerkmale medizinischer elektrischer Geräte und Systeme. Die EN-Fassung mit A13:2024 ist unter der MDR im Amtsblatt zitiert.",
    regulations: ["EU 2017/745", "MedDO SR 812.213"],
    workflows: ["MDR – Technische Dokumentation prüfen"],
  },
  {
    number: "ISO 10993-1",
    title: "Biological evaluation of medical devices — Part 1: Requirements and general principles for the evaluation of biological safety within a risk management process",
    edition: "2025",
    body: "ISO",
    harmonisationMdr: "Harmonisiert",
    harmonisationIvdr: "Nicht im Amtsblatt",
    ojReference:
      "MDR: EN ISO 10993-1:2025, aufgenommen mit dem Durchführungsbeschluss (EU) 2026/1231 vom 11. Juni 2026, veröffentlicht im Amtsblatt am 17. Juni 2026.",
    fdaRecognition:
      "Die FDA führt Ausgaben der Reihe ISO 10993 in der Datenbank der anerkannten Konsensnormen. Die anerkannte Ausgabe kann von der EN-Fassung 2025 abweichen.",
    officialUrl: "https://www.iso.org/standard/10993-1",
    summary:
      "Teil 1 der Reihe ISO 10993. Er beschreibt die Bewertung der biologischen Sicherheit im Risikomanagement. Weitere Teile, darunter ISO 10993-23, sind eigene Einträge. Der Normtext wird hier nicht wiedergegeben.",
    regulations: ["EU 2017/745", "MedDO SR 812.213"],
    workflows: ["MDR – Technische Dokumentation prüfen"],
  },
  {
    number: "ISO 10993-23",
    title: "Biological evaluation of medical devices — Part 23: Tests for irritation",
    edition: "2021",
    body: "ISO",
    harmonisationMdr: "Harmonisiert",
    harmonisationIvdr: "Nicht im Amtsblatt",
    ojReference:
      "MDR: EN ISO 10993-23:2021, Beschluss (EU) 2021/1182 vom 16. Juli 2021, ABl. L 256 vom 19.7.2021, S. 100, Eintrag 1.",
    fdaRecognition:
      "Die FDA führt Ausgaben der Reihe ISO 10993 in der Datenbank der anerkannten Konsensnormen.",
    officialUrl: "https://www.iso.org/standard/74151.html",
    summary:
      "Teil 23 der Reihe ISO 10993 zu Irritationsprüfungen. Unter der MDR seit dem ersten Harmonisierungsbeschluss im Amtsblatt. Der Normtext wird hier nicht wiedergegeben.",
    regulations: ["EU 2017/745", "MedDO SR 812.213"],
    workflows: ["MDR – Technische Dokumentation prüfen"],
  },
  {
    number: "IEC 62366-1",
    title: "Medical devices — Part 1: Application of usability engineering to medical devices",
    edition: "2015, Amendment 1, konsolidiert 2020",
    body: "IEC",
    harmonisationMdr: "Nicht im Amtsblatt",
    harmonisationIvdr: "Nicht im Amtsblatt",
    ojReference: null,
    fdaRecognition:
      "Recognition Number 5-129, IEC 62366-1 Edition 1.1 2020-06, vollständige Anerkennung. Dieselbe Anerkennung umfasst ANSI AAMI IEC 62366-1:2015+AMD1:2020.",
    officialUrl: "https://webstore.iec.ch/en/publication/21863",
    summary:
      "Gebrauchstauglichkeits-Engineering für Medizinprodukte, angebunden an das Risikomanagement. Die Norm ist Stand der Technik und unter MDR und IVDR nicht im Amtsblatt zitiert.",
    regulations: ["EU 2017/745", "EU 2017/746", "MedDO SR 812.213"],
    workflows: ["MDR – Technische Dokumentation prüfen"],
  },
  {
    number: "AAMI TIR45",
    title: "Guidance on the use of AGILE practices in the development of medical device software",
    edition: "2023",
    body: "AAMI",
    harmonisationMdr: "Nicht im Amtsblatt",
    harmonisationIvdr: "Nicht im Amtsblatt",
    ojReference: null,
    fdaRecognition: "Recognition Number 13-143, AAMI TIR45:2023, vollständige Anerkennung, eingetragen am 26. Mai 2025.",
    officialUrl: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfStandards/results.cfm?title=TIR45",
    summary:
      "Technischer Bericht der AAMI zur Anwendung agiler Praktiken in der Softwareentwicklung von Medizinprodukten. Kein EN-Norm, deshalb keine Harmonisierung unter MDR oder IVDR. Der Berichtstext wird hier nicht wiedergegeben.",
    regulations: ["EU 2017/745", "IEC 62304:2006"],
    workflows: ["MDR – Technische Dokumentation prüfen"],
  },
  {
    number: "ASTM F2503",
    title: "Standard Practice for Marking Medical Devices and Other Items for Safety in the Magnetic Resonance Environment",
    edition: "2020",
    body: "ASTM",
    harmonisationMdr: "Nicht im Amtsblatt",
    harmonisationIvdr: "Nicht im Amtsblatt",
    ojReference: null,
    fdaRecognition:
      "Recognition Number 8-528, ASTM F2503-20, laut Recognition List 054 vom 3. März 2021. Ob eine neuere Ausgabe die Anerkennung ersetzt hat, steht in der FDA-Datenbank.",
    officialUrl: "https://www.astm.org/f2503-20.html",
    summary:
      "Kennzeichnung von Medizinprodukten für die Magnetresonanzumgebung. US-Konsensnorm von ASTM, nicht als EN-Norm unter MDR oder IVDR im Amtsblatt. Der Normtext wird hier nicht wiedergegeben.",
    regulations: ["EU 2017/745", "21 CFR 820"],
    workflows: ["MDR – Technische Dokumentation prüfen"],
  },
];

export async function seedStandards(prisma: PrismaClient) {
  for (const entry of standards) {
    const { regulations, workflows, ...data } = entry;
    const saved = await prisma.standard.upsert({
      where: { number: entry.number },
      update: data,
      create: data,
    });
    await prisma.standardRegulation.deleteMany({ where: { standardId: saved.id } });
    await prisma.standardWorkflow.deleteMany({ where: { standardId: saved.id } });
    const regulationRows = await prisma.regulation.findMany({
      where: { code: { in: regulations }, organizationId: null },
      select: { id: true },
    });
    if (regulationRows.length > 0) {
      await prisma.standardRegulation.createMany({
        data: regulationRows.map((regulation) => ({ standardId: saved.id, regulationId: regulation.id })),
      });
    }
    const workflowRows = await prisma.workflow.findMany({
      where: { name: { in: workflows } },
      select: { id: true },
    });
    if (workflowRows.length > 0) {
      await prisma.standardWorkflow.createMany({
        data: workflowRows.map((workflow) => ({ standardId: saved.id, workflowId: workflow.id })),
      });
    }
  }
}
