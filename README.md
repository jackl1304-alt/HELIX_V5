# HELIX V5 – Regulatory Intelligence Platform

MedTech-Plattform für Regularien, Standards, Patente, Workflows und Audit. Die laufende App ist das Next.js-Frontend mit Server Actions und Prisma. Spezifikationen und HTML-Prototypen bleiben unter `docs/` und im Repository liegen.

## Voraussetzungen

- Node.js 20 oder neuer
- PostgreSQL 16

Postgres startet am einfachsten mit Docker:

```bash
docker compose up -d
```

Ohne Docker reicht jeder Server, der zu `DATABASE_URL` passt.

## Start

Im Projektroot:

```bash
npm install
npm run start:local
```

`start:local` legt `frontend/.env` aus `.env.example` an, startet Postgres über Docker Compose (falls Docker vorhanden ist), spielt die Migration ein, seedet die Wissensbasis und startet die App. Danach liegt sie auf [http://localhost:3000](http://localhost:3000).

Ohne Docker vorher selbst Postgres bereitstellen, `frontend/.env` anlegen und dann:

```bash
npm run db:setup
npm run dev
```

## Build

Beide Befehle müssen durchlaufen. Eine laufende Datenbank ist dafür nicht nötig.

```bash
npm run build
npm run build -w helix-v5-frontend
```

Der Root-Build geht über Turborepo und ruft denselben Frontend-Build auf.

## Umgebung

Vorlage: `.env.example`. Next.js und Prisma lesen `frontend/.env`.

| Variable | Pflicht | Bedeutung |
| --- | --- | --- |
| `DATABASE_URL` | ja | PostgreSQL, z. B. `postgresql://helix:helix@localhost:5432/helix?schema=public` |
| `HELIX_ACTOR_EMAIL` | nein | Benutzer für Audit-Einträge, bis es eine Anmeldung gibt. Standard `marco@helix.local`, wird beim Seed angelegt. |
| `EPO_OPS_CONSUMER_KEY` | nein | Consumer Key von [developers.epo.org](https://developers.epo.org/) |
| `EPO_OPS_CONSUMER_SECRET` | nein | Consumer Secret. Ohne beide Werte verlinkt die Patentsuche auf Espacenet und erfindet keine Treffer. |

## Daten

`npm run db:setup` erzeugt den Prisma-Client, spielt `frontend/prisma/migrations` ein und schreibt `backend/real-regulations-seed.ts` in die globale Wissensbasis (Regularien, MDCG-Guidance, Zulassungswege). Der Lauf ist wiederholbar und aktualisiert diese globalen Einträge anhand des Codes.

Zusätzlich legt der Seed die Organisation **HELIX Demo**, den Benutzer **Marco** und drei Arbeits-Workflows an. Die Workflows sind interne Startpunkte, keine behördlichen Datensätze. Eigene Workflows bleiben beim erneuten Seed erhalten.

Schema (eine Quelle): `frontend/prisma/schema.prisma`. Neon und Vercel: `docs/VERCEL_NEON_SETUP.md`.

## Nützliche Befehle

```bash
npm run dev          # nur die App
npm run db:seed      # Seed erneut
npm run db:setup     # generate, migrate, seed
```

## Noch offen

Gegen `docs/COVERAGE_MATRIX.md` fehlen in der laufenden App vor allem Rechtsprechung, Vigilance (MAUDE, EUDAMED, BfArM, MHRA), laufende Zulassungen, Projektakten, Alerts, Volltextsuche und Assistenten. Anmeldung und Rollen stehen im Schema, sind aber noch nicht angebunden. Das NestJS-Backend aus `docs/ARCHITECTURE.md` ist nicht Teil dieses Stands.
