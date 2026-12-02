# CPC Subclass A61B – Detail (Diagnosis; Surgery; Identification)

**Offizielle Quellen:**
- CPC Scheme A61B: https://www.uspto.gov/web/patents/classification/cpc/html/cpc-A61B.html
- CPC Definition A61B: https://www.uspto.gov/web/patents/classification/cpc/html/defA61B.html
- Version: 2026.08

## Scope
A61B umfasst Instrumente, Geräte und Verfahren für:
- **Diagnose** (Untersuchung, Messung, Monitoring)
- **Chirurgie** (mechanische und nicht-mechanische Eingriffe)
- **Identifikation** von Personen

## Hauptgruppen (Main Groups)

| Gruppe | Titel | Typische Inhalte |
|--------|-------|------------------|
| **A61B 1/00** | Instruments for performing medical examinations of the interior of cavities or tubes (e.g. endoscopes) | Endoskope, Laryngoskope, Bronchoskope, Arthroskope |
| **A61B 3/00** | Apparatus for testing the eyes; Instruments for examining the eyes | Augenuntersuchung, Tonometer, Refraktometer |
| **A61B 5/00** | Measuring for diagnostic purposes; Identification of persons | Vitalparameter, ECG, Blutdruck, Sensoren, Telemetrie |
| **A61B 6/00** | Apparatus or devices for radiation diagnosis | Röntgen, CT, Strahlendiagnostik |
| **A61B 8/00** | Diagnosis using ultrasonic, sonic or infrasonic waves | Ultraschall-Diagnostik |
| **A61B 10/00** | Other methods or instruments for diagnosis (e.g. biopsy) | Biopsie, Probenahme |
| **A61B 17/00** | Surgical instruments, devices or methods | Chirurgische Instrumente, Tourniquets, Scheren, Klemmen |
| **A61B 18/00** | Surgical instruments for transferring non-mechanical forms of energy | Elektrokauter, Laserchirurgie, Kryochirurgie |
| **A61B 34/00** | Computer-aided surgery; Manipulators or robots specially adapted for use in surgery | Robotik, Navigation |
| **A61B 90/00** | Instruments, implements or accessories for surgery or diagnosis not covered by other groups | Zubehör, sterile Abdeckungen etc. |

## Wichtige Subgroups (Auswahl)

### A61B 1/00 – Endoskope
- A61B 1/00002 – Operational features of endoscopes
- A61B 1/005 – Flexible endoscopes
- A61B 1/267 – for the respiratory tract (Laryngoskope, Bronchoskope)
- A61B 1/317 – for bones or joints (Arthroskope)

### A61B 5/00 – Diagnose-Messungen
- A61B 5/0002 – Remote monitoring of patients using telemetry
- A61B 5/02 – Evaluating the cardiovascular system (Puls, Blutdruck)
- A61B 5/05 – Detecting by electric currents or magnetic fields
- A61B 5/055 – Magnetic resonance imaging (MRI)
- A61B 5/24 – Detecting bioelectric signals (ECG, EEG etc.)

### A61B 17/00 – Chirurgie
- A61B 17/02 – Implements for holding wounds open
- A61B 17/12 – for ligaturing or otherwise compressing tubular parts
- A61B 17/32 – Surgical cutting instruments
- A61B 17/34 – Trocars; Puncturing needles

### A61B 18/00 – Energiebasierte Chirurgie
- A61B 18/12 – by heating by passing a current through the tissue
- A61B 18/20 – by applying electromagnetic radiation (Laser)

## Praktische CQL-Suchen für HELIX / EPO

```
cpc=A61B                          # Gesamte Subclass
cpc=A61B1/00                      # Endoskope
cpc=A61B5/00 AND pd>20200101      # Diagnose-Sensoren seit 2020
cpc=A61B17/00                     # Chirurgische Instrumente
cpc=A61B18/00                     # Laser / Elektrokauter
cpc=A61B34/00                     # Chirurgische Robotik
```

## Integration in HELIX
Diese Gruppen sind direkt in den EPO-Suchen und im `PatentReference`-Modell nutzbar.  
Offizielle Scheme und Definitionen sind klickbar hinterlegt.

**Nächster Schritt:** Wichtige A61B-Gruppen als strukturierte Knowledge-Einträge in der Datenbank anlegen.
