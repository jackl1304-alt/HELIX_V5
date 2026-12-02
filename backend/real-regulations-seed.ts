// HELIX V5 – Real Regulatory Knowledge Seed
// Sources are official and cited. Full texts remain on official sites (clickable).
// Excerpts are short public summaries or official opening statements.

export const realRegulations = [
  {
    title: "Regulation (EU) 2017/745 on medical devices (MDR)",
    code: "EU 2017/745",
    version: "Consolidated 20.03.2023",
    jurisdiction: "EU",
    officialUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02017R0745-20230320",
    eliOrIdentifier: "http://data.europa.eu/eli/reg/2017/745/2023-03-20",
    effectiveDate: new Date("2017-05-26"),
    status: "In force",
    summary: "Lays down rules concerning the placing on the market, making available on the market or putting into service of medical devices for human use and accessories for such devices in the Union. Establishes a robust, transparent regulatory framework ensuring high level of safety and health while supporting innovation. Replaces Directives 90/385/EEC and 93/42/EEC.",
    fullTextExcerpt: "This Regulation lays down rules concerning the placing on the market, making available on the market or putting into service of medical devices for human use and accessories for such devices in the Union. (Article 1(1))",
    sourceCitation: "Regulation (EU) 2017/745 of the European Parliament and of the Council of 5 April 2017 on medical devices. Official Journal L 117, 5.5.2017. Consolidated version via EUR-Lex.",
    clauses: [
      {
        number: "Article 1",
        title: "Subject matter and scope",
        content: "This Regulation lays down rules concerning the placing on the market, making available on the market or putting into service of medical devices for human use and accessories for such devices in the Union.",
        officialReference: "Article 1(1) MDR"
      },
      {
        number: "Chapter I",
        title: "Scope and definitions",
        content: "Defines the scope of the regulation and key terms including 'medical device'.",
        officialReference: "Chapter I MDR"
      }
    ]
  },
  {
    title: "Regulation (EU) 2016/679 General Data Protection Regulation (GDPR)",
    code: "EU 2016/679",
    version: "Original + consolidated",
    jurisdiction: "EU",
    officialUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679",
    eliOrIdentifier: "http://data.europa.eu/eli/reg/2016/679/oj",
    effectiveDate: new Date("2018-05-25"),
    status: "In force",
    summary: "Lays down rules relating to the protection of natural persons with regard to the processing of personal data and rules relating to the free movement of personal data. Protects fundamental rights and freedoms of natural persons, in particular their right to the protection of personal data.",
    fullTextExcerpt: "This Regulation lays down rules relating to the protection of natural persons with regard to the processing of personal data and rules relating to the free movement of personal data. (Article 1(1))",
    sourceCitation: "Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (General Data Protection Regulation). OJ L 119, 4.5.2016.",
    clauses: [
      {
        number: "Article 5",
        title: "Principles relating to processing of personal data",
        content: "Personal data shall be processed lawfully, fairly and in a transparent manner; collected for specified, explicit and legitimate purposes; adequate, relevant and limited; accurate; kept no longer than necessary; processed in a manner that ensures appropriate security.",
        officialReference: "Article 5 GDPR"
      }
    ]
  },
  {
    title: "ISO 13485:2016 – Medical devices — Quality management systems — Requirements for regulatory purposes",
    code: "ISO 13485:2016",
    version: "Third edition, confirmed 2025",
    jurisdiction: "International",
    officialUrl: "https://www.iso.org/standard/59752.html",
    eliOrIdentifier: "ISO 13485:2016",
    effectiveDate: new Date("2016-03-01"),
    status: "Current (confirmed)",
    summary: "Specifies requirements for a quality management system where an organization needs to demonstrate its ability to provide medical devices and related services that consistently meet customer and applicable regulatory requirements. Applicable throughout the medical device life cycle. Harmonised under EU MDR/IVDR.",
    fullTextExcerpt: "This International Standard specifies requirements for a quality management system where an organization needs to demonstrate its ability to provide medical devices and related services that consistently meet customer and applicable regulatory requirements.",
    sourceCitation: "ISO 13485:2016, Medical devices — Quality management systems — Requirements for regulatory purposes. International Organization for Standardization. Confirmed 2025.",
    clauses: [
      {
        number: "Clause 4",
        title: "Quality management system",
        content: "General requirements including risk-based approach, documentation, quality manual, and medical device file.",
        officialReference: "ISO 13485:2016 Clause 4"
      },
      {
        number: "Clause 7",
        title: "Product realization",
        content: "Planning, design and development, purchasing, production and service provision, including traceability and validation.",
        officialReference: "ISO 13485:2016 Clause 7"
      }
    ]
  },
  {
    title: "ISO 14971:2019 – Medical devices — Application of risk management to medical devices",
    code: "ISO 14971:2019",
    version: "Third edition, confirmed 2025",
    jurisdiction: "International",
    officialUrl: "https://www.iso.org/standard/72704.html",
    eliOrIdentifier: "ISO 14971:2019",
    effectiveDate: new Date("2019-12-10"),
    status: "Current",
    summary: "Specifies terminology, principles and a process for risk management of medical devices, including software as a medical device and IVDs. Covers the entire life cycle: hazard identification, risk estimation/evaluation, control, and monitoring of effectiveness. Does not prescribe acceptable risk levels.",
    fullTextExcerpt: "This document specifies terminology, principles and a process for risk management of medical devices, including software as a medical device and in vitro diagnostic medical devices.",
    sourceCitation: "ISO 14971:2019, Medical devices — Application of risk management to medical devices. International Organization for Standardization.",
    clauses: [
      { number: "Clause 4", title: "General requirements for risk management", content: "Establish, document and maintain a risk management process throughout the life cycle.", officialReference: "ISO 14971:2019 Clause 4" },
      { number: "Clause 7", title: "Risk control", content: "Risk control measures in order of priority: inherent safety by design, protective measures, information for safety.", officialReference: "ISO 14971:2019 Clause 7" }
    ]
  },
  {
    title: "21 CFR Part 820 – Quality Management System Regulation (QMSR)",
    code: "21 CFR 820",
    version: "QMSR effective 2 February 2026",
    jurisdiction: "USA",
    officialUrl: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-820",
    eliOrIdentifier: "21 CFR Part 820",
    effectiveDate: new Date("2026-02-02"),
    status: "In force",
    summary: "FDA Quality Management System Regulation for finished medical devices. Incorporates ISO 13485:2016 by reference while retaining certain FDA-specific requirements. Governs design, manufacture, packaging, labeling, storage, installation and servicing.",
    fullTextExcerpt: "Current good manufacturing practice (CGMP) requirements are set forth in this quality management system regulation (QMSR). The requirements in this part govern the methods used in, and the facilities and controls used for, the design, manufacture, packaging, labeling, storage, installation, and servicing of all finished devices intended for human use.",
    sourceCitation: "21 CFR Part 820, Quality Management System Regulation. Final rule published 2 February 2024, effective 2 February 2026. Incorporates ISO 13485:2016.",
    clauses: [
      { number: "§ 820.1", title: "Scope", content: "Applicability to manufacturers of finished devices intended for human use.", officialReference: "21 CFR 820.1" },
      { number: "§ 820.10", title: "Requirements for a quality management system", content: "Document a QMS that complies with applicable requirements of ISO 13485 and this part.", officialReference: "21 CFR 820.10" }
    ]
  },
  {
    title: "Health Canada Medical Devices Regulations (SOR/98-282)",
    code: "SOR/98-282",
    version: "Current as of 2026",
    jurisdiction: "Canada",
    officialUrl: "https://laws-lois.justice.gc.ca/eng/regulations/SOR-98-282/",
    eliOrIdentifier: "SOR/98-282",
    status: "In force",
    summary: "Regulates the sale, import and advertising of medical devices in Canada. Devices are classified into Classes I–IV. Class II–IV require a Medical Device Licence (MDL). Class I and certain activities require a Medical Device Establishment Licence (MDEL).",
    sourceCitation: "Medical Devices Regulations, SOR/98-282. Health Canada. https://www.canada.ca/en/health-canada/services/drugs-health-products/medical-devices.html",
    clauses: []
  },
  {
    title: "Australia – Therapeutic Goods (Medical Devices) Regulations 2002",
    code: "TGA MD Regulations",
    version: "Current",
    jurisdiction: "Australia",
    officialUrl: "https://www.tga.gov.au/products/medical-devices",
    status: "In force",
    summary: "Framework for medical devices and IVDs in Australia. Devices must be included in the Australian Register of Therapeutic Goods (ARTG). Classification based on risk. Conformity assessment against Essential Principles.",
    sourceCitation: "Therapeutic Goods Administration (TGA). Australian Regulatory Guidelines for Medical Devices (ARGMD).",
    clauses: []
  },
  {
    title: "Japan – Pharmaceuticals and Medical Devices Act (PMD Act)",
    code: "PMD Act",
    version: "Current",
    jurisdiction: "Japan",
    officialUrl: "https://www.pmda.go.jp/english/review-services/reviews/0004.html",
    status: "In force",
    summary: "Regulates medical devices in Japan. Classification Class I–IV. Pathways: Notification (Class I), Certification by registered body (certain Class II/III), Approval by MHLW after PMDA review (higher risk).",
    sourceCitation: "Pharmaceuticals and Medical Devices Agency (PMDA) / Ministry of Health, Labour and Welfare (MHLW).",
    clauses: []
  },
  {
    title: "China – Regulations on the Supervision and Administration of Medical Devices",
    code: "NMPA Regulations",
    version: "Revised 2024/2025",
    jurisdiction: "China",
    officialUrl: "https://www.nmpa.gov.cn/",
    status: "In force",
    summary: "National framework administered by NMPA. Class I (filing), Class II and III (registration). Includes GMP, clinical evaluation and post-market requirements.",
    sourceCitation: "National Medical Products Administration (NMPA). Regulations on the Supervision and Administration of Medical Devices.",
    clauses: []
  },
  {
    title: "IEC 62304:2006 – Medical device software – Software life cycle processes",
    code: "IEC 62304:2006",
    version: "2006 + AMD1:2015",
    jurisdiction: "International",
    officialUrl: "https://www.iso.org/standard/38421.html",
    status: "Current",
    summary: "Defines life cycle requirements for medical device software (SaMD and software in a medical device). Processes for development, maintenance, risk management integration and software safety classification (Class A/B/C).",
    sourceCitation: "IEC 62304:2006/AMD1:2015, Medical device software — Software life cycle processes. International Electrotechnical Commission.",
    clauses: []
  },
  {
    title: "ANVISA RDC 751/2022 – Medical Devices (Brazil)",
    code: "RDC 751/2022",
    version: "2022",
    jurisdiction: "Brazil",
    officialUrl: "https://www.gov.br/anvisa/pt-br/english/regulation-of-products/medical-devices",
    status: "In force",
    summary: "Defines risk classification (I–IV), notification (Class I/II) and registration (Class III/IV) regimes, labeling and instructions for use. Foreign manufacturers require a Brazilian Registration Holder (BRH). MDSAP accepted for GMP.",
    sourceCitation: "Resolução da Diretoria Colegiada – RDC nº 751, de 15 de setembro de 2022. ANVISA.",
    clauses: []
  },
  {
    title: "UK Medical Devices Regulations 2002 (UK MDR 2002)",
    code: "UK MDR 2002",
    version: "SI 2002 No 618 as amended",
    jurisdiction: "UK",
    officialUrl: "https://www.gov.uk/guidance/regulating-medical-devices-in-the-uk",
    status: "In force",
    summary: "Regulates medical devices in Great Britain. UKCA marking or continued CE recognition. Mandatory registration with MHRA. UK Approved Bodies for higher-risk devices.",
    sourceCitation: "The Medical Devices Regulations 2002 (SI 2002 No 618). MHRA.",
    clauses: []
  },
  {
    title: "Swiss Medical Devices Ordinance (MedDO / MepV)",
    code: "MedDO SR 812.213",
    version: "of 1 July 2020, in force 26 May 2021",
    jurisdiction: "Switzerland",
    officialUrl: "https://www.fedlex.admin.ch/eli/cc/2020/552/en",
    eliOrIdentifier: "https://www.fedlex.admin.ch/eli/cc/2020/552",
    effectiveDate: new Date("2021-05-26"),
    status: "In force",
    summary: "Swiss ordinance on medical devices, SR 812.213, aligned with the EU MDR and applied as an independent regime. Foreign manufacturers need a Swiss authorised representative. Economic operators register in swissdamed. CE marking is recognised. Swissmedic runs market surveillance and materiovigilance.",
    sourceCitation: "Medical Devices Ordinance of 1 July 2020 (MedDO; MepV), SR 812.213. Fedlex, CC 2020 552. Swissmedic.",
    clauses: [
      {
        number: "Art. 51",
        title: "Authorised representative",
        content: "A manufacturer established outside Switzerland designates an authorised representative in Switzerland before placing devices on the market.",
        officialReference: "Art. 51 MedDO, SR 812.213"
      }
    ]
  },
  {
    title: "Swiss Ordinance on In Vitro Diagnostic Medical Devices (IvDO / IvDV)",
    code: "IvDO SR 812.219",
    version: "of 4 May 2022, in force 25 May 2022",
    jurisdiction: "Switzerland",
    officialUrl: "https://www.fedlex.admin.ch/eli/cc/2022/291/en",
    eliOrIdentifier: "https://www.fedlex.admin.ch/eli/cc/2022/291",
    effectiveDate: new Date("2022-05-25"),
    status: "In force",
    summary: "Swiss ordinance on in vitro diagnostic medical devices and their accessories, SR 812.219. It follows the IVDR structure and leaves general laboratory and research-use-only products outside its scope unless the manufacturer intends them for in vitro diagnostic examination. Devices that combine an IVD with a medical device under the MedDO are covered by the IvDO only for the IVD part.",
    sourceCitation: "Ordinance of 4 May 2022 on In Vitro Diagnostic Medical Devices (IvDO; IvDV), SR 812.219. AS 2022 291. Fedlex.",
    clauses: [
      {
        number: "Art. 1",
        title: "Scope",
        content: "The ordinance applies to in vitro diagnostic medical devices and accessories as defined in its Article 3.",
        officialReference: "Art. 1 IvDO, SR 812.219"
      }
    ]
  },
  {
    title: "IMDRF Essential Principles of Safety and Performance (N47)",
    code: "IMDRF/N47",
    version: "Edition 2, 2024",
    jurisdiction: "International",
    officialUrl: "https://www.imdrf.org/documents/essential-principles-safety-and-performance-medical-devices-and-ivd-medical-devices",
    status: "Final",
    summary: "Harmonized essential principles of safety and performance for medical devices and IVDs. Fundamental design and manufacturing requirements applicable throughout the life cycle. Used by multiple regulatory authorities as reference.",
    sourceCitation: "IMDRF/GRRP WG/N47 FINAL:2024 (Edition 2). International Medical Device Regulators Forum.",
    clauses: []
  },
  {
    title: "Regulation (EU) 2017/746 on in vitro diagnostic medical devices (IVDR)",
    code: "EU 2017/746",
    version: "Original, application from 26 May 2022",
    jurisdiction: "EU",
    officialUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32017R0746",
    eliOrIdentifier: "http://data.europa.eu/eli/reg/2017/746/oj",
    effectiveDate: new Date("2022-05-26"),
    status: "In force",
    summary: "Lays down rules for placing on the market, making available and putting into service in vitro diagnostic medical devices for human use and their accessories in the Union. Replaces Directive 98/79/EC. Devices are classed A to D. Classes B, C and D require a notified body. Application started on 26 May 2022, with later transitional rules for certain legacy devices.",
    fullTextExcerpt: "This Regulation lays down rules concerning the placing on the market, making available on the market or putting into service of in vitro diagnostic medical devices for human use and accessories for such devices in the Union. (Article 1(1))",
    sourceCitation: "Regulation (EU) 2017/746 of the European Parliament and of the Council of 5 April 2017 on in vitro diagnostic medical devices. OJ L 117, 5.5.2017.",
    clauses: [
      {
        number: "Article 1",
        title: "Subject matter and scope",
        content: "Rules for placing on the market and putting into service of in vitro diagnostic medical devices and their accessories.",
        officialReference: "Article 1(1) IVDR"
      },
      {
        number: "Annex VIII",
        title: "Classification rules",
        content: "IVDs are divided into classes A, B, C and D according to intended purpose and the risk to the patient and to public health.",
        officialReference: "Annex VIII IVDR"
      }
    ]
  }
];

export const realGuidanceDocuments = [
  {
    reference: "MDCG 2021-24",
    title: "Guidance on classification of medical devices",
    jurisdiction: "EU",
    officialUrl: "https://health.ec.europa.eu/latest-updates/mdcg-2021-24-guidance-classification-medical-devices-2021-10-04_en",
    publicationDate: new Date("2021-10-04"),
    summary: "Provides guidance on the application of the classification rules in Annex VIII of the MDR. Includes synoptic diagrams for non-invasive, invasive and active devices.",
    relatedTo: "MDR"
  },
  {
    reference: "MU600_00_016",
    title: "Obligations of economic operators in Switzerland",
    jurisdiction: "Switzerland",
    officialUrl: "https://www.swissmedic.ch/swissmedic/en/home/medical-devices/market-access/ch-rep.html",
    publicationDate: new Date("2026-10-26"),
    summary: "Swissmedic information sheet MU600_00_016, version 8.0, valid from 26 October 2026. It sets out the obligations of the Swiss authorised representative, the importer and the distributor under the MedDO and the IvDO, including the written mandate, the PRRC and the CHRN registration.",
    relatedTo: "MedDO, IvDO"
  },
  {
    reference: "MU680_50_012",
    title: "Online help for the medical-device publication service",
    jurisdiction: "Switzerland",
    officialUrl: "https://www.swissmedic.ch/dam/swissmedic/en/dokumente/medizinprodukte/mep_urr/mu680_50_012d_mb_online-hilfefuermep-publikationsservice.pdf.download.pdf/MU680_50_012e_WL_Online_help_MD_publication_service.pdf",
    publicationDate: new Date("2026-02-09"),
    summary: "Swissmedic working document MU680_50_012, version 1.2, valid from 9 February 2026. It explains the public FSCA list: publication date, manufacturer, trade name, the case number Vk_YYYYMMDD_xx and the Swissmedic reference.",
    relatedTo: "MedDO, IvDO"
  },
  {
    reference: "Swissmedic FSCA list",
    title: "List of Field Safety Corrective Actions",
    jurisdiction: "Switzerland",
    officialUrl: "https://www.swissmedic.ch/en/product-safety/medical-device-safety/FSCA-Liste",
    publicationDate: new Date("2026-02-09"),
    summary: "Swissmedic publishes Field Safety Notices for devices on the Swiss or Liechtenstein market in the form supplied by the manufacturer. The machine-readable export of that list is the source of the vigilance import.",
    relatedTo: "MedDO, IvDO"
  }
];

export const realApprovalPathways = [
  {
    name: "CE Marking under MDR",
    jurisdiction: "EU",
    description: "Conformity assessment procedure leading to CE marking under Regulation (EU) 2017/745. Involves notified body for higher classes.",
    officialUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02017R0745-20230320",
    typicalTimeline: "6–18 months depending on class and notified body"
  },
  {
    name: "FDA 510(k)",
    jurisdiction: "USA",
    description: "Premarket notification demonstrating substantial equivalence to a legally marketed predicate device.",
    officialUrl: "https://www.fda.gov/medical-devices/premarket-submissions-selecting-and-preparing-correct-submission/premarket-notification-510k",
    typicalTimeline: "90 days (FDA goal)"
  }
];
