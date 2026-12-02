# CPC-Klassifikation – Detail für MedTech (HELIX V5)

**Offizielle Quellen:**
- CPC Guide: https://link.epo.org/cpc/Guide+to+the+CPC.pdf
- USPTO CPC Schemes: https://www.uspto.gov/web/patents/classification/cpc/html/
- Espacenet Classification Search: https://worldwide.espacenet.com/

## Struktur der CPC
CPC (Cooperative Patent Classification) ist das gemeinsame Klassifikationssystem von EPO und USPTO.  
Hierarchie: Section → Class → Subclass → Group → Subgroup

Beispiel: `A61B 5/00`
- A = Human Necessities
- A61 = Medical or Veterinary Science; Hygiene
- A61B = Diagnosis; Surgery; Identification
- A61B 5/00 = Measuring for diagnostic purposes

## Wichtigste Subclasses für MedTech

| CPC | Bezeichnung | Typische Inhalte | Offizielle Scheme |
|-----|-------------|------------------|-------------------|
| **A61B** | Diagnosis; Surgery; Identification | Endoskope, chirurgische Instrumente, Diagnose-Messgeräte, Biopsie | [USPTO A61B](https://www.uspto.gov/web/patents/classification/cpc/html/cpc-A61B.html) |
| **A61F** | Filters implantable into blood vessels; Prostheses; Stents; Orthopaedic devices | Implantate, Stents, Prothesen, Bandagen | [USPTO A61F](https://www.uspto.gov/web/patents/classification/cpc/html/cpc-A61F.html) |
| **A61M** | Devices for introducing media into the body | Katheter, Infusionspumpen, Inhalatoren, Dialyse | [USPTO A61M](https://www.uspto.gov/web/patents/classification/cpc/html/cpc-A61M.html) |
| **A61N** | Electrotherapy; Magnetotherapy; Radiation therapy | Stimulatoren, Defibrillatoren, Strahlentherapie | - |
| **G16H** | Healthcare Informatics | Software, Datenverarbeitung speziell für Medizin/Healthcare | [USPTO G16H](https://www.uspto.gov/web/patents/classification/cpc/html/cpc-G16H.html) |
| **A61L** | Methods or apparatus for sterilising materials | Sterilisation, Desinfektion | - |

## Praktische CQL-Beispiele für EPO OPS / Espacenet

```
cpc=A61B                          # Alle Diagnose & Chirurgie
cpc=A61B5/00 AND pd>20200101      # Diagnose-Messgeräte seit 2020
cpc=A61F2/00                      # Implantate & Prothesen
cpc=A61M25/00                     # Katheter
cpc=G16H40/00                     # Betrieb von Medizinprodukten (Software)
cpc=(A61B OR A61F OR A61M) AND ta="sensor"
```

## Integration in HELIX
- CPC-Klassen werden im `PatentReference`-Modell als Array gespeichert
- Suche über Server Actions mit CQL
- Direkte Links zu Espacenet und USPTO CPC Definitionen

**Nächster Schritt:** CPC-Referenzdaten als eigene Knowledge-Einträge in der Datenbank anlegen.
