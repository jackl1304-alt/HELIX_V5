# IPC vs. CPC – Vergleich für MedTech (HELIX V5)

**Offizielle Quellen:**
- IPC Guide (WIPO): https://www.wipo.int/classifications/ipc/
- CPC Guide (EPO/USPTO): https://link.epo.org/cpc/Guide+to+the+CPC.pdf
- IPC Scheme: https://www.wipo.int/classifications/ipc/en/

## Kurzvergleich

| Aspekt | **IPC** (International Patent Classification) | **CPC** (Cooperative Patent Classification) |
|--------|-----------------------------------------------|---------------------------------------------|
| **Verwaltung** | WIPO (Strasbourg Agreement 1971) | EPO + USPTO gemeinsam |
| **Sections** | A–H (8) | A–H + **Y** (9) |
| **Granularität** | ~70.000–80.000 Symbole | ~250.000 Symbole |
| **Updates** | Jährlich (1. Januar) | Mehrfach pro Jahr |
| **Detailgrad** | Basis-Klassifikation | Deutlich feiner (viele Untergruppen) |
| **Nutzung** | Weltweit (alle Patentämter) | EPO, USPTO + viele weitere Ämter |
| **MedTech-Relevanz** | A61B, A61F, A61M etc. vorhanden | Dieselben + viele zusätzliche Subgroups + Section Y |

## Wichtige Gemeinsamkeiten
- Gleiche Hierarchie: Section → Class → Subclass → Group → Subgroup
- Gleiche Haupt-Subclasses für MedTech: **A61B, A61F, A61M, A61N, A61L**
- CPC ist **kompatibel** mit IPC (CPC erweitert IPC)

## Wichtige Unterschiede für die Praxis

| Thema | IPC | CPC |
|-------|-----|-----|
| Suche in Espacenet | Möglich, aber gröber | Bevorzugt (feiner) |
| Neue Technologien | Langsamer | Schneller (Section Y) |
| Software / Health IT | Begrenzt | **G16H** stärker ausgebaut |
| Detail-Suche | Oft zu breit | Präziser |

## Empfehlung für HELIX
1. **Primär CPC** nutzen (bessere Granularität, direkt in EPO OPS/Espacenet)
2. **IPC als Fallback** für Dokumente, die nur IPC haben (z. B. ältere oder bestimmte nationale Anmeldungen)
3. Beide in der Datenbank speichern, wenn verfügbar

## Beispiel MedTech
| Bereich | IPC / CPC Subclass | Bemerkung |
|---------|---------------------|---------|
| Diagnose & Chirurgie | A61B | Identisch in beiden |
| Implantate & Stents | A61F | CPC hat mehr Subgroups |
| Katheter & Infusion | A61M | CPC detaillierter |
| Health IT | G16H | In CPC stärker ausgeprägt |

**Nächster Schritt:** IPC-Referenzen parallel zu CPC in der Knowledge Base hinterlegen.
