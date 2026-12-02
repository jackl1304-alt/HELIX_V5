# HELIX – Vercel + Neon Setup

## 1. Neon (PostgreSQL)

1. https://neon.tech → Sign up (GitHub)
2. Create Project → Name: `helix-v5`
3. Copy Connection String (Pooled)

## 2. Vercel

1. https://vercel.com → Import GitHub Repo `jackl1304-alt/HELIX_V5`
2. Framework: Next.js
3. Root Directory: `frontend`
4. Environment Variables:
   - `DATABASE_URL` = Neon Connection String
   - `NEXTAUTH_SECRET` = random string
   - `NEXTAUTH_URL` = https://your-app.vercel.app

## 3. Schema

Die Datei `backend/schema.prisma` ist die Basis.  
Nach dem Deploy:

```bash
npx prisma db push
```

## 4. Free Limits

| Service | Limit |
|---------|-------|
| Vercel | 100 GB-h Compute / Monat |
| Neon | 0.5 GB Storage, 1 Project |

---

*Setup für HELIX V5*
