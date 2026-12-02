# HELIX – Sicherheitsmeldungen / Vigilance

**Stand:** 02.12.2026  
**Quellen:** FDA, European Commission (EUDAMED), MDCG

---

## USA – FDA

### MAUDE / AEMS
- **MAUDE** (Manufacturer and User Facility Device Experience): Öffentliche Datenbank für Medical Device Reports (MDRs)
- Enthält Berichte von Herstellern, Importeuren, User Facilities und freiwillige Meldungen
- **AEMS** (Adverse Event Monitoring System): Neue einheitliche Plattform seit März 2026, ersetzt MAUDE schrittweise
- Daten: Letzte 10 Jahre in der öffentlichen Ansicht, ältere Daten als Download

**Zugang:**
- https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfmaude/search.cfm
- openFDA API: https://api.fda.gov/device/event

**Limitationen:** Passive Surveillance, keine Inzidenzraten, keine Kausalität.

---

## EU – EUDAMED / MDR Vigilance

### Rechtliche Grundlage
- MDR Art. 87–92
- Meldepflicht für Serious Incidents und Field Safety Corrective Actions (FSCA)

### Fristen (MIR – Manufacturer Incident Report)
| Schwere | Frist |
|---------|-------|
| Tod / schwerwiegende Verschlechterung | 2 Tage |
| Sonstige Serious Incidents | 10 Tage |
| Andere | 15 Tage |

### Status EUDAMED (Stand 2026)
- Module Actor, UDI/Devices, Notified Bodies & Certificates, Market Surveillance: **pflichtig seit 28.05.2026**
- Vigilance-Modul: noch nicht verpflichtend (frühestens 2028)
- Aktuell: Meldung weiterhin über nationale Behörden (z. B. BfArM, MHRA)

**MIR Form:** Version 7.3.1 (pflichtig seit 2026)

---

## Weitere Quellen

| Land / Behörde | Quelle | Link |
|----------------|--------|------|
| Deutschland | BfArM Vigilance | https://www.bfarm.de |
| UK | MHRA Alerts | https://www.gov.uk/drug-device-alerts |
| Schweiz | Swissmedic | https://www.swissmedic.ch |
| Kanada | Health Canada | https://www.canada.ca |
| Australien | TGA | https://www.tga.gov.au |

---

## HELIX-Integration

- Filterbare Übersicht nach Land, Gerätetyp, Schweregrad
- Direkte Links zu MAUDE / EUDAMED / nationalen Behörden
- Verknüpfung mit Regulatory Updates und Rechtsprechung
- Alerting bei neuen High-Impact-Meldungen (Enterprise+)

---

*Dokument für HELIX V5 – Sicherheitsmeldungen / Vigilance*
