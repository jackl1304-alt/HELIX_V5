# HELIX – Vercel + Neon Setup

Ein Prisma-Schema: `frontend/prisma/schema.prisma`.  
Migrationen: `frontend/prisma/migrations`.  
Die Wissensbasis kommt aus `backend/real-regulations-seed.ts` und wird mit dem Seed in Neon geschrieben.

Vercel liest die `vercel.json` im Repository-Root. **Root Directory in Vercel auf dem Repository-Root lassen**, nicht auf `frontend`. Die Build-Befehle wechseln selbst in `frontend/`. Ein gesetztes Root Directory `frontend` würde `cd frontend` ein zweites Mal ausführen.

## 1. Neon (PostgreSQL)

1. https://neon.tech → Sign up (GitHub)
2. Create Project → Name: `helix-v5`
3. Connection String kopieren. Für die App die **pooled** URL nehmen. Für `prisma migrate deploy` die **direct** URL, falls die pooled URL am Migrieren scheitert (Neon zeigt beide im Dashboard).

## 2. Migration und Seed gegen Neon

Einmalig vom eigenen Rechner, im Repository-Root, mit der Neon-URL:

```bash
cd frontend
DATABASE_URL="postgresql://…neon…/helix?sslmode=require" npx prisma migrate deploy
DATABASE_URL="postgresql://…neon…/helix?sslmode=require" npx prisma db seed
```

`migrate deploy` legt die Tabellen an, einschließlich Vigilanz, Normen, Zulassungen, Projekte und Hinweise. `db seed` schreibt Regularien (darunter IVDR, MepV/MedDO und IvDV/IvDO), Swissmedic-Merkblätter, Normenmetadaten, Guidance, Zulassungswege, die Organisation HELIX Demo, die Konten, Vigilanz einschließlich Swissmedic-FSCA, Rechtsprechung, interne Zulassungsvorgänge, Projektakten und Hinweise. Der Seed ist wiederholbar und setzt die Demo-Passwörter auf `helix-local` zurück.

Der Vercel-Build führt **kein** Migrate und **kein** Seed aus. Er führt `prisma generate` aus (`prebuild` von `npm run build`), damit der Client zum Schema passt.

## 3. Vercel

1. https://vercel.com → Import GitHub Repo `jackl1304-alt/HELIX_V5`
2. Framework: Next.js
3. Root Directory: Repository-Root (`.`)
4. Build und Install kommen aus `vercel.json`:
   - Install: `cd frontend && npm install`
   - Build: `cd frontend && npm run build`
   - Output: `frontend/.next`
5. Environment Variables (Production und Preview):

| Variable | Pflicht | Bedeutung |
| --- | --- | --- |
| `DATABASE_URL` | ja | Neon, pooled, mit `sslmode=require` |
| `NEXTAUTH_SECRET` | ja | Langes Zufallsgeheimnis. next-auth 4 liest `NEXTAUTH_SECRET`. Fehlt es, nimmt der Code `AUTH_SECRET`. |
| `NEXTAUTH_URL` | ja | Öffentliche URL, z. B. `https://<projekt>.vercel.app`. next-auth 4 liest `NEXTAUTH_URL`. |
| `HELIX_ACTOR_EMAIL` | nein | Seed-Benutzer, Standard `marco@helix.local` |
| `EPO_OPS_CONSUMER_KEY` | nein | EPO OPS. Ohne Key verlinkt die Patentsuche Espacenet. |
| `EPO_OPS_CONSUMER_SECRET` | nein | EPO OPS |
| `OPENFDA_API_KEY` | nein | Höheres Kontingent für MAUDE. Ohne Key bleibt die öffentliche openFDA-API nutzbar, bei Ausfall die gesäten Meldungen. |
| `HELIX_AI_API_KEY` | nein | OpenAI-kompatibler Schlüssel. Ohne Key antwortet der Assistent aus der Wissensbasis, ohne Modellaufruf. |
| `HELIX_AI_BASE_URL` | nein | Standard `https://api.openai.com/v1` |
| `HELIX_AI_MODEL` | nein | Standard `gpt-4o-mini` |
| `AZURE_AD_CLIENT_ID` | nein | Microsoft Entra ID. Alle drei Azure-Variablen zusammen, sonst bleibt der Button aus. |
| `AZURE_AD_CLIENT_SECRET` | nein | Entra ID |
| `AZURE_AD_TENANT_ID` | nein | Verzeichnis-ID, nicht `common`, wenn der Mandant fest ist |
| `GOOGLE_CLIENT_ID` | nein | Google. Beide Google-Variablen zusammen. |
| `GOOGLE_CLIENT_SECRET` | nein | Google |
| `OIDC_CLIENT_ID` | nein | Beliebiger OIDC-Anbieter. Client, Secret und Issuer zusammen. |
| `OIDC_CLIENT_SECRET` | nein | OIDC |
| `OIDC_ISSUER` | nein | Issuer-URL, daraus wird `/.well-known/openid-configuration` |
| `OIDC_NAME` | nein | Beschriftung des Buttons, Standard `Enterprise-IdP` |

Callback-URLs in der App-Registrierung des IdP, mit der öffentlichen Vercel-URL:

- `https://<projekt>.vercel.app/api/auth/callback/azure-ad`
- `https://<projekt>.vercel.app/api/auth/callback/google`
- `https://<projekt>.vercel.app/api/auth/callback/oidc`

Lokal dieselben Pfade unter `http://localhost:3000`. Die Passwort-Anmeldung bleibt. Ein neues SSO-Konto wird der ersten Organisation als Leser zugeordnet. Ein Admin setzt die Rolle unter `/team`. `NEXTAUTH_URL` muss die URL sein, unter der die Callbacks erreichbar sind.

Nach dem ersten Deploy Migration und Seed aus Abschnitt 2 ausführen, danach die App neu laden.

Anmeldung nach dem Seed: `marco@helix.local` / `helix-local` (Rolle ADMIN). Leser zum Prüfen der Rechte: `viewer@helix.local` / `helix-local`.

## 4. Free Limits

| Service | Limit |
|---------|-------|
| Vercel | 100 GB-h Compute / Monat |
| Neon | 0.5 GB Storage, 1 Project |

---

*Setup für HELIX V5*
