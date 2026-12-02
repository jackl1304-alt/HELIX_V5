# HELIX V5 – Regulatory Platform
## Architecture Decision Record & Overview

**Version:** V5.0 – Professional Restart  
**Status:** Decided & Implemented Foundation  
**Lead:** Chief Developer (Grok)  
**Date:** 2026-12-01

### Vision
HELIX V5 is a modern, enterprise-grade Regulatory & Compliance Platform.  
It enables organizations to manage regulations, run compliant workflows, maintain immutable audit trails, and deliver clear, customer-oriented insights.

### Technology Decisions (Latest Professional Standards 2026)

| Layer              | Choice                          | Rationale |
|--------------------|----------------------------------|---------|
| Frontend           | Next.js 15 + TypeScript + App Router | Best-in-class performance, SEO, developer experience |
| UI                 | Tailwind CSS + shadcn/ui         | Professional, accessible, maintainable design system |
| Backend            | NestJS (TypeScript) modular      | Enterprise structure, DDD-friendly, scalable |
| Database           | PostgreSQL + Prisma ORM          | Reliability, strong typing, migrations |
| Auth               | Better Auth / Auth.js + RBAC     | Secure, modern, flexible |
| Search             | OpenSearch / Meilisearch         | Fast full-text on regulations |
| Storage            | S3-compatible                    | Documents & attachments |
| Infrastructure     | Docker + Kubernetes-ready        | Production-grade |
| Observability      | OpenTelemetry + Prometheus       | Professional operations |

### Core Domains (Bounded Contexts)
1. **Regulation Library** – Versioned regulations, change tracking
2. **Compliance Workflows** – Approval processes, checklists, tasks
3. **Audit & Evidence** – Immutable logs, evidence collection
4. **Document Vault** – Secure document management with retention
5. **Risk & Reporting** – Dashboards, risk scoring, exports
6. **Organization & Access** – Multi-tenant, fine-grained permissions

### Customer-Oriented Principles
- Clear, calm, trustworthy visual language (navy + teal)
- Guided onboarding
- Role-based dashboards
- One-click compliance status
- Exportable audit reports

### Next Implementation Steps
- Full monorepo setup (Turborepo)
- Prisma schema for core entities
- Authentication + Organization model
- Dashboard UI with real components
- Regulation versioning engine

### Knowledge Base
- Alle Regularien stammen aus offiziellen Quellen (EUR-Lex, ISO).
- Jeder Eintrag hat `officialUrl`, Zitation und strukturierte Klauseln.
- Volltexte bleiben auf den offiziellen Seiten (klickbar); die DB speichert Metadaten + Exzerpte für Suche und Nachvollziehbarkeit.
- Seed: `backend/real-regulations-seed.ts`
- System-Architekt: Architektur & ADRs
- Backend-Lead: NestJS modules & Prisma
- Frontend-Lead: Next.js + shadcn
- DevOps: Docker/K8s & CI
- Product & Erfolg: Customer journeys & content
