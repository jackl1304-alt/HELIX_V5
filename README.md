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
| `HELIX_ACTOR_EMAIL` | nein | Seed-Admin, Standard `marco@helix.local`. Passwort nach dem Seed: `helix-local`. |
| `NEXTAUTH_SECRET` | ja, sobald jemand sich anmeldet | Geheimnis für next-auth 4. Lokal steht ein Platzhalter in `.env.example`. |
| `NEXTAUTH_URL` | ja, für die Anmeldung | Lokal `http://localhost:3000`. In Vercel die öffentliche URL. |
| `EPO_OPS_CONSUMER_KEY` | nein | Consumer Key von [developers.epo.org](https://developers.epo.org/) |
| `EPO_OPS_CONSUMER_SECRET` | nein | Consumer Secret. Ohne beide Werte verlinkt die Patentsuche auf Espacenet und erfindet keine Treffer. |
| `OPENFDA_API_KEY` | nein | Höheres Kontingent für MAUDE. Ohne Key bleibt die öffentliche openFDA-API nutzbar. |
| `HELIX_AI_API_KEY` | nein | OpenAI-kompatibler Schlüssel. Ohne Schlüssel antwortet der Assistent nur mit Treffern. |
| `HELIX_AI_BASE_URL` | nein | Standard `https://api.openai.com/v1` |
| `HELIX_AI_MODEL` | nein | Standard `gpt-4o-mini` |
| `AZURE_AD_CLIENT_ID`, `AZURE_AD_CLIENT_SECRET`, `AZURE_AD_TENANT_ID` | nein | Microsoft Entra ID. Der Button erscheint nur, wenn alle drei gesetzt sind. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | nein | Google. Der Button erscheint nur, wenn beide gesetzt sind. |
| `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET`, `OIDC_ISSUER` | nein | Beliebiger OIDC-Anbieter. `OIDC_NAME` beschriftet den Button. |
| Callback-URLs | nein | `https://<projekt>.vercel.app/api/auth/callback/azure-ad`, `/google` und `/oidc`. Lokal dieselben Pfade unter `http://localhost:3000`. |

## Daten

`npm run db:setup` erzeugt den Prisma-Client, spielt `frontend/prisma/migrations` ein und schreibt `backend/real-regulations-seed.ts` in die globale Wissensbasis (Regularien, MDCG-Guidance, Zulassungswege). Der Lauf ist wiederholbar und aktualisiert diese globalen Einträge anhand des Codes.

Zusätzlich legt der Seed die Organisation **HELIX Demo**, die Konten **marco@helix.local** (Admin) und **viewer@helix.local** (Leser), drei Arbeits-Workflows, Vigilanzmeldungen einschließlich Swissmedic, EuGH- und BGH-Entscheidungen, Normenmetadaten, interne Zulassungsvorgänge, Projektakten und Hinweise an. Passwort beider Konten: `helix-local`. Ein erneuter Seed setzt diese Passwörter zurück. Die Workflows und Zulassungsvorgänge sind interne Startpunkte, keine behördlichen Datensätze. Eigene Workflows bleiben beim erneuten Seed erhalten.

Schema (eine Quelle): `frontend/prisma/schema.prisma`. Neon und Vercel: `docs/VERCEL_NEON_SETUP.md`.

## Nützliche Befehle

```bash
npm run dev          # nur die App
npm run db:seed      # Seed erneut
npm run db:setup     # generate, migrate, seed
```

## Noch offen

Anmeldung läuft über next-auth 4 mit E-Mail und Passwort. Microsoft Entra ID, Google und ein generischer OIDC-Anbieter kommen dazu, sobald ihre Variablen gesetzt sind. Rollen aus dem Schema steuern das Schreiben: Admin, Regulatory Manager und Compliance dürfen speichern, Leser nicht. Ein Admin ändert Rollen unter `/team`. Vigilanz einschließlich Swissmedic, Rechtsprechung, Normen, Zulassungstracker, Projektakten, Hinweise, Volltextsuche und der Assistent sind angebunden.

Gegen `docs/ARCHITECTURE.md` bleiben das NestJS-Backend und OpenSearch offen.
