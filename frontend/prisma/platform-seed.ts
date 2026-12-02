import type { PrismaClient } from "@prisma/client";

const vigilance = [
  {
    source: "MAUDE",
    externalId: "2032227-2020-110169",
    title: "Medtronic 630G – gerissenes Pumpengehäuse",
    deviceName: "Artificial pancreas device system, threshold suspend",
    manufacturer: "Medtronic Puerto Rico Operations Co.",
    eventType: "Malfunction",
    jurisdiction: "USA",
    reportDate: new Date("2020-04-27T00:00:00.000Z"),
    severity: "Malfunction",
    summary:
      "openFDA-MAUDE-Bericht 2032227-2020-110169: Insulinpumpe 630G (MMT-1715K) mit gerissenem Gehäuse am Batterietubus, fehlendem Retainer und Reservoir, das nicht einrastet. Medtronic konnte den Displacement-Test nicht durchführen.",
    officialUrl: 'https://api.fda.gov/device/event.json?search=report_number:"2032227-2020-110169"',
  },
  {
    source: "MAUDE",
    externalId: "2032227-2020-110172",
    title: "Medtronic 630G – klebende Tasten",
    deviceName: "Artificial pancreas device system, threshold suspend",
    manufacturer: "Medtronic Puerto Rico Operations Co.",
    eventType: "Malfunction",
    jurisdiction: "USA",
    reportDate: new Date("2020-04-27T00:00:00.000Z"),
    severity: "Malfunction",
    summary:
      "openFDA-MAUDE-Bericht 2032227-2020-110172: Insulinpumpe 630G (MMT-1714K), klebende Tasten, Zahlen lassen sich nicht wählen. Das Produkt wurde nicht zurückgesandt, ein Gerätebeitrag zum Ereignis war zum Berichtszeitpunkt nicht feststellbar.",
    officialUrl: 'https://api.fda.gov/device/event.json?search=report_number:"2032227-2020-110172"',
  },
  {
    source: "BFARM",
    externalId: "08712/20",
    title: "FSN ELUVIA Drug-Eluting Vascular Stent System",
    deviceName: "ELUVIA Drug-Eluting Vascular Stent System",
    manufacturer: "Boston Scientific Corporation, Marlborough",
    eventType: "Field safety notice",
    jurisdiction: "DE",
    reportDate: new Date("2020-06-18T00:00:00.000Z"),
    severity: "FSCA",
    summary:
      "BfArM-Kundeninformation 08712/20 vom 18.06.2020: dringende Sicherheitsinformation zu ELUVIA, Produktgruppe nichtaktive Implantate. Details stehen in der Herstellerinformation, die das BfArM veröffentlicht.",
    officialUrl: "https://www.bfarm.de/SharedDocs/Kundeninfos/DE/11/2020/08712-20_kundeninfo_de.html",
  },
  {
    source: "BFARM",
    externalId: "10918-17",
    title: "FSN ELUVIA, November 2017",
    deviceName: "ELUVIA Drug-Eluting Vascular Stent System",
    manufacturer: "Boston Scientific Corporation, Marlborough",
    eventType: "Field safety notice",
    jurisdiction: "DE",
    reportDate: new Date("2017-11-06T00:00:00.000Z"),
    severity: "FSCA",
    summary:
      "BfArM-Kundeninformation 10918-17, veröffentlicht am 06.11.2017: Urgent Field Safety Notice für das ELUVIA Drug-Eluting Vascular Stent System von Boston Scientific.",
    officialUrl: "https://www.bfarm.de/SharedDocs/Kundeninfos/EN/11/2017/10918-17_kundeninfo_en.html",
  },
  {
    source: "MHRA",
    externalId: "2017/011/008/228/007",
    title: "MHRA Field Safety Notice ELUVIA und Innova",
    deviceName: "ELUVIA Over the Wire Drug-Eluting Vascular Stent System",
    manufacturer: "Boston Scientific",
    eventType: "Field safety notice",
    jurisdiction: "UK",
    reportDate: new Date("2017-11-13T00:00:00.000Z"),
    severity: "FSN",
    summary:
      "MHRA-Liste der Field Safety Notices vom 6. bis 10. November 2017, veröffentlicht am 13.11.2017. Enthalten sind ELUVIA und Innova von Boston Scientific, Referenz 2017/011/008/228/007, Produktgruppe periphere Gefäßimplantate.",
    officialUrl: "https://www.gov.uk/drug-device-alerts/field-safety-notice-06-to-10-november-2017",
  },
  {
    source: "EUDAMED",
    externalId: "MDR-ART-87",
    title: "EUDAMED Vigilance – schwerwiegende Vorkommnisse",
    deviceName: "Vigilance-Modul",
    manufacturer: null,
    eventType: "Meldepflicht",
    jurisdiction: "EU",
    reportDate: new Date("2022-05-26T00:00:00.000Z"),
    severity: "Rahmen",
    summary:
      "Hersteller melden schwerwiegende Vorkommnisse über das Vigilance-Modul. MDR Artikel 87: Gefahr für die öffentliche Gesundheit unverzüglich, spätestens nach 2 Tagen; Tod oder unerwartete schwerwiegende Verschlechterung unverzüglich, spätestens nach 10 Tagen; sonstige schwerwiegende Vorkommnisse unverzüglich, spätestens nach 15 Tagen. Die öffentliche EUDAMED-Oberfläche bleibt die amtliche Quelle.",
    officialUrl: "https://health.ec.europa.eu/medical-devices-eudamed_en",
  },
  {
    source: "SWISSMEDIC",
    externalId: "Vk_20261123_031",
    title: "LIFEPAK 35",
    deviceName: "MD: Defibrillators",
    manufacturer: "PHYSIO-CONTROL, Inc.",
    eventType: "Field safety corrective action",
    jurisdiction: "CH",
    reportDate: new Date("2026-12-01T00:00:00.000Z"),
    severity: "FSCA",
    summary:
      "Swissmedic-FSCA Vk_20261123_031, veröffentlicht am 1. Dezember 2026. Defibrillator LIFEPAK 35 von PHYSIO-CONTROL, Modell 70335. Die Feldnachricht steht auf der öffentlichen FSCA-Liste.",
    officialUrl: "https://fsca.swissmedic.ch/mep/#?q=Vk_20261123_031",
  },
  {
    source: "SWISSMEDIC",
    externalId: "Vk_20261130_001",
    title: "CGM CLINICAL Medication",
    deviceName: "MD: Medical device software",
    manufacturer: "CompuGroup Medical Software GmbH",
    eventType: "Field safety corrective action",
    jurisdiction: "CH",
    reportDate: new Date("2026-12-01T00:00:00.000Z"),
    severity: "FSCA",
    summary:
      "Swissmedic-FSCA Vk_20261130_001, veröffentlicht am 1. Dezember 2026. Medizinproduktsoftware CGM CLINICAL Medication, Softwareversion 9.1. Die Feldnachricht steht auf der öffentlichen FSCA-Liste.",
    officialUrl: "https://fsca.swissmedic.ch/mep/#?q=Vk_20261130_001",
  },
  {
    source: "SWISSMEDIC",
    externalId: "Vk_20261130_015",
    title: "PRISMAX",
    deviceName: "MD: Haemodialysis system, institutional",
    manufacturer: "Baxter Healthcare SA",
    eventType: "Field safety corrective action",
    jurisdiction: "CH",
    reportDate: new Date("2026-12-01T00:00:00.000Z"),
    severity: "FSCA",
    summary:
      "Swissmedic-FSCA Vk_20261130_015, veröffentlicht am 1. Dezember 2026. Hämodialysesystem PRISMAX von Baxter Healthcare SA, Control Unit V3 und V2. Die Feldnachricht steht auf der öffentlichen FSCA-Liste.",
    officialUrl: "https://fsca.swissmedic.ch/mep/#?q=Vk_20261130_015",
  },
];

const cases = [
  {
    title: "Snitem und Philips France – Verordnungssoftware als Medizinprodukt",
    court: "Gerichtshof der Europäischen Union",
    jurisdiction: "EU",
    date: new Date("2017-12-07T00:00:00.000Z"),
    officialUrl: "https://curia.europa.eu/juris/liste.jsf?num=C-329/16",
    citation: "C-329/16, ECLI:EU:C:2017:947",
    parties: "Syndicat national de l'industrie des technologies médicales (Snitem) und Philips France",
    summary:
      "Urteil vom 7. Dezember 2017. Software, die ärztliche Verordnungen von Arzneimitteln unterstützt und dabei Patientendaten nutzt, kann ein Medizinprodukt im Sinne der Richtlinie 93/42/EWG sein. Eine nationale Zertifizierung darf das CE-Kennzeichenverfahren nicht ersetzen.",
    relevance: "Klassifizierung von Software",
  },
  {
    title: "Schmitt / TÜV Rheinland – Pflichten der benannten Stelle",
    court: "Gerichtshof der Europäischen Union",
    jurisdiction: "EU",
    date: new Date("2017-02-16T00:00:00.000Z"),
    officialUrl: "https://curia.europa.eu/juris/liste.jsf?num=C-219/15",
    citation: "C-219/15, ECLI:EU:C:2017:128",
    parties: "Elisabeth Schmitt gegen TÜV Rheinland LGA Products GmbH",
    summary:
      "Urteil vom 16. Februar 2017 auf Vorlage des Bundesgerichtshofs. Eine benannte Stelle muss nicht generell unangemeldete Inspektionen, Produktprüfungen oder die Sichtung von Geschäftsunterlagen durchführen. Liegen Hinweise vor, dass ein Medizinprodukt die Anforderungen verfehlen kann, muss sie alle erforderlichen Maßnahmen ergreifen. Ob eine schuldhafte Pflichtverletzung gegenüber Endempfängern haftet, richtet sich unter den Grundsätzen der Äquivalenz und Effektivität nach nationalem Recht.",
    relevance: "Haftung benannter Stellen",
  },
  {
    title: "Boston Scientific – fehlerhafte Serie bei Herzschrittmachern",
    court: "Gerichtshof der Europäischen Union",
    jurisdiction: "EU",
    date: new Date("2015-03-05T00:00:00.000Z"),
    officialUrl: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:62013CJ0503",
    citation: "C-503/13 und C-504/13, ECLI:EU:C:2015:148",
    parties: "Boston Scientific Medizintechnik GmbH gegen AOK Sachsen-Anhalt und Betriebskrankenkasse RWE",
    summary:
      "Urteil vom 5. März 2015 auf Vorlage des Bundesgerichtshofs. Haben Produkte einer Gruppe oder Serie wie Herzschrittmacher und implantierbare Kardioverter-Defibrillatoren einen potenziellen Fehler, dürfen alle Produkte dieser Serie als fehlerhaft gelten, ohne dass der Fehler am einzelnen Gerät nachgewiesen ist. Die Kosten der Austauschoperation sind ersatzfähiger Personenschaden im Sinne der Produkthaftungsrichtlinie 85/374/EWG.",
    relevance: "Produkthaftung",
  },
  {
    title: "BGH VII ZR 36/14 – PIP-Implantate und benannte Stelle",
    court: "Bundesgerichtshof",
    jurisdiction: "DE",
    date: new Date("2017-06-22T00:00:00.000Z"),
    officialUrl: "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/VII_ZS/2014/VII_ZR__36-14B.pdf?__blob=publicationFile&v=1",
    citation: "VII ZR 36/14, ECLI:DE:BGH:2017:220617UVIIZR36.14.0",
    parties: "Patientin gegen benannte Stelle, Anschluss an EuGH C-219/15",
    summary:
      "Urteil vom 22. Juni 2017. Der VII. Zivilsenat weist die Revision zurück und schließt an das EuGH-Urteil C-219/15 an. Es geht um Silikonbrustimplantate der Klasse III, bei denen Industriesilikon verwendet worden war, und um die Pflichten der beauftragten benannten Stelle im Konformitätsbewertungsverfahren.",
    relevance: "Haftung benannter Stellen",
  },
];

const checklist = `GSPR-Checkliste Infusionspumpe P-200
Interne Arbeitsfassung der Organisation HELIX Demo.

1. Zweckbestimmung: stationäre Infusion durch medizinisches Fachpersonal.
2. Risikosteuerung nach ISO 14971, Zuordnung zu den allgemeinen Sicherheits- und Leistungsanforderungen der MDR, Anhang I.
3. Software-Lebenszyklus nach IEC 62304. Die Sicherheitsklasse steht im Architekturdokument.
4. Gebrauchstauglichkeit nach IEC 62366-1, formative Prüfung der Bedienoberfläche.
5. Kennzeichnung und Gebrauchsanweisung in den Sprachen der Zielländer.
6. Klinische Bewertung. Äquivalenz nur mit belegtem Predicate.
7. PMS-Plan und Turnus des Periodic Safety Update Report.
`;

export async function seedPlatform(prisma: PrismaClient, organizationId: string, userId: string) {
  for (const report of vigilance) {
    await prisma.vigilanceReport.upsert({
      where: { source_externalId: { source: report.source, externalId: report.externalId } },
      update: report,
      create: report,
    });
  }

  for (const entry of cases) {
    const existing = await prisma.caseLaw.findFirst({ where: { citation: entry.citation } });
    if (existing) {
      await prisma.caseLaw.update({ where: { id: existing.id }, data: entry });
    } else {
      await prisma.caseLaw.create({ data: entry });
    }
  }

  const approvals = [
    {
      productName: "Infusionspumpe P-200",
      pathway: "FDA 510(k)",
      jurisdiction: "USA",
      status: "In Prüfung",
      referenceCode: "K-intern-P200",
      ownerName: "Marco",
      submittedOn: new Date("2026-09-14T00:00:00.000Z"),
      targetDate: new Date("2026-12-14T00:00:00.000Z"),
      officialUrl: "https://www.fda.gov/medical-devices/premarket-submissions-selecting-and-preparing-correct-submission/premarket-notification-510k",
      notes: "Interner Tracker der HELIX Demo. Substantial Equivalence gegen eine bereits gesetzlich vermarktete Infusionspumpe. Kein amtlicher FDA-Datensatz.",
    },
    {
      productName: "Infusionspumpe P-200",
      pathway: "CE-Kennzeichnung MDR, Klasse IIb",
      jurisdiction: "EU",
      status: "Nachforderung",
      referenceCode: "NB-P200-TD",
      ownerName: "Marco",
      submittedOn: new Date("2026-06-02T00:00:00.000Z"),
      targetDate: new Date("2027-01-15T00:00:00.000Z"),
      officialUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02017R0745-20230320",
      notes: "Benannte Stelle hat die klinische Bewertung und die Software-Akte nachgefordert. Interner Projektstand, keine EUDAMED-Registrierung.",
    },
    {
      productName: "Sepsis-Panel IVD",
      pathway: "IVDR Klasse C",
      jurisdiction: "EU",
      status: "Vorbereitung",
      referenceCode: "IVDR-SEP-01",
      ownerName: "Marco",
      submittedOn: null,
      targetDate: new Date("2027-05-01T00:00:00.000Z"),
      officialUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32017R0746",
      notes: "Leistungsbewertung und Benannte-Stelle-Vertrag sind offen. Klasse C nach Anhang VIII der IVDR, weil das Panel Therapieentscheidungen bei Sepsis unterstützt.",
    },
  ];

  for (const approval of approvals) {
    const existing = await prisma.approval.findFirst({
      where: { productName: approval.productName, pathway: approval.pathway, organizationId },
    });
    if (existing) {
      await prisma.approval.update({ where: { id: existing.id }, data: approval });
    } else {
      await prisma.approval.create({ data: { ...approval, organizationId } });
    }
  }

  const projects = [
    {
      code: "P200-TD",
      name: "Technische Dokumentation P-200",
      description: "Projektakte der Infusionspumpe P-200: Zweckbestimmung, GSPR-Zuordnung, Software-Akte und klinische Bewertung.",
      status: "In Bearbeitung",
    },
    {
      code: "SEP-PERF",
      name: "Leistungsbewertung Sepsis-Panel",
      description: "Projektakte zum IVD-Panel: wissenschaftlicher Validitätsbericht, analytische und klinische Leistung nach IVDR Anhang XIII.",
      status: "Geplant",
    },
  ];

  for (const project of projects) {
    const existing = await prisma.project.findFirst({ where: { code: project.code, organizationId } });
    const saved = existing
      ? await prisma.project.update({ where: { id: existing.id }, data: project })
      : await prisma.project.create({ data: { ...project, organizationId } });
    if (project.code === "P200-TD") {
      const fileName = "GSPR-Checkliste-P200.txt";
      const content = new Uint8Array(Buffer.from(checklist, "utf8"));
      const file = await prisma.projectFile.findFirst({ where: { projectId: saved.id, fileName } });
      const fileData = {
        title: "GSPR-Checkliste P-200",
        fileName,
        mimeType: "text/plain",
        sizeBytes: content.length,
        notes: "Interne Prüfliste, kein amtlicher MDR-Text.",
        content,
      };
      if (file) await prisma.projectFile.update({ where: { id: file.id }, data: fileData });
      else await prisma.projectFile.create({ data: { ...fileData, projectId: saved.id } });
    }
  }

  const alerts = [
    {
      title: "BfArM-Kundeninformation ELUVIA",
      body: "Kundeninformation 08712/20 zum ELUVIA Drug-Eluting Vascular Stent System ist in der Vigilanz hinterlegt.",
      kind: "VIGILANCE",
      href: "/vigilance",
    },
    {
      title: "IVDR in der Wissensbasis",
      body: "Verordnung (EU) 2017/746 ist als eigener Eintrag gesät.",
      kind: "REGULATION",
      href: "/knowledge?q=IVDR",
    },
  ];
  for (const alert of alerts) {
    const existing = await prisma.alert.findFirst({ where: { userId, title: alert.title } });
    if (!existing) await prisma.alert.create({ data: { ...alert, userId } });
  }
}
