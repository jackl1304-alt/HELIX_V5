import Link from "next/link";
import { DbBanner } from "@/components/db-banner";
import { LogoMark } from "@/components/logo-mark";
import { StatusBadge } from "@/components/status-badge";
import { readDb } from "@/lib/db";
import { loadLanding } from "@/lib/queries";

export const dynamic = "force-dynamic";

const areas = [
  { href: "/dashboard", title: "Dashboard", text: "Zähler, Organisationen und neue Einträge." },
  { href: "/regulations", title: "Regularien", text: "Bibliothek plus eigene, zitierte Regularien." },
  { href: "/knowledge", title: "Knowledge Base", text: "Offizielle Texte, Guidance und Zulassungswege." },
  { href: "/standards", title: "Normen", text: "Metadaten zu EN, ISO, IEC, AAMI und ASTM. Kein Normtext." },
  { href: "/vigilance", title: "Vigilanz", text: "MAUDE, Swissmedic, BfArM, MHRA und EUDAMED." },
  { href: "/patents", title: "EPO Patente", text: "OPS, sobald Schlüssel da sind. Sonst Espacenet." },
  { href: "/cases", title: "Rechtsprechung", text: "EuGH und BGH, mit amtlicher Fundstelle." },
  { href: "/approvals", title: "Zulassungen", text: "Interner Tracker, inklusive IVDR-Vorbereitung." },
  { href: "/projects", title: "Projektakten", text: "Dateien und Notizen in der Datenbank." },
  { href: "/search", title: "Suche", text: "Volltext über Regularien, Normen, Fälle, Vigilanz und Patente." },
  { href: "/assistant", title: "Assistent", text: "Antworten aus der Wissensbasis, mit Modell wenn ein Schlüssel gesetzt ist." },
  { href: "/workflows", title: "Workflows", text: "Prüfschritte der Demo-Organisation." },
  { href: "/audit", title: "Audit Trail", text: "Wer hat was angelegt oder geändert." },
];

export default async function LandingPage() {
  const { data, error } = await readDb(loadLanding);
  const regulations = data?.regulations ?? [];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3">
            <LogoMark />
            <span className="font-semibold tracking-tight">HELIX</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#bereiche" className="hover:text-slate-900">
              Bereiche
            </a>
            <a href="#quellen" className="hover:text-slate-900">
              Quellen
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-slate-600 hover:text-slate-900">
              Anmelden
            </Link>
            <Link href="/dashboard" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
              Zur App
            </Link>
          </div>
        </div>
      </header>

      <section className="hero-gradient px-6 pb-16 pt-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
              Regulatory Intelligence für MedTech
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              Navigate Regulation.
              <span className="gradient-text block">Accelerate Growth.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              HELIX bündelt zitierte Regularien, Standards, Guidance und Patente. Diese lokale Version ist der Stand, auf dem wir die nächsten Module aufsetzen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard" className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800">
                Dashboard öffnen
              </Link>
              <Link href="/knowledge" className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium hover:bg-slate-50">
                Knowledge Base
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/70">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Knowledge Base</p>
              <p className="text-xs text-slate-500">{regulations.length} Einträge</p>
            </div>
            <ul className="mt-4 space-y-3">
              {regulations.slice(0, 5).map((regulation) => (
                <li key={regulation.id} className="rounded-xl border border-slate-100 px-3 py-2">
                  <p className="text-xs text-teal-700">
                    {regulation.code} · {regulation.jurisdiction}
                  </p>
                  <p className="text-sm font-medium">{regulation.title}</p>
                </li>
              ))}
              {regulations.length === 0 && (
                <li className="rounded-xl border border-dashed px-3 py-6 text-center text-sm text-slate-500">
                  Noch keine Regularien geladen.
                </li>
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-100 px-6 py-8">
        <div className="mx-auto grid max-w-6xl gap-6 text-center sm:grid-cols-4">
          <Stat value={regulations.length} label="Regularien" />
          <Stat value={data?.jurisdictions ?? 0} label="Jurisdiktionen" />
          <Stat value={data?.guidanceCount ?? 0} label="Guidance" />
          <Stat value={data?.workflowCount ?? 0} label="Workflows" />
        </div>
      </section>

      {error ? (
        <div className="mx-auto max-w-6xl px-6 pt-8">
          <DbBanner message={error} />
        </div>
      ) : null}

      <section id="quellen" className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-tight">Offizielle Quellen</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Jeder Eintrag bleibt zitiert und verlinkt. Volltexte liegen auf der Behördenseite, HELIX speichert Metadaten und kurze Auszüge.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {regulations.map((regulation) => (
              <a
                key={regulation.id}
                href={regulation.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border bg-white p-5 transition hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-medium text-teal-700">{regulation.jurisdiction}</p>
                  <StatusBadge status={regulation.status} />
                </div>
                <p className="mt-2 font-medium">{regulation.code}</p>
                <p className="mt-1 text-sm text-slate-600">{regulation.title}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="bereiche" className="bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-tight">In der App</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {areas.map((area) => (
              <Link key={area.href} href={area.href} className="rounded-xl border bg-white p-5 hover:border-teal-600">
                <p className="font-medium">{area.title}</p>
                <p className="mt-2 text-sm text-slate-600">{area.text}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">
            {data?.pathwayCount ?? 0} Zulassungswege und {data?.patentCount ?? 0} gespeicherte Patentverweise. Patente kommen aus EPO OPS, sobald die Schlüssel gesetzt sind.
          </p>
        </div>
      </section>

      <footer className="border-t border-slate-100 px-6 py-8 text-sm text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <p>HELIX V5 · Regulatory Intelligence für MedTech</p>
          <Link href="/dashboard" className="text-teal-700 hover:underline">
            Platform öffnen
          </Link>
        </div>
      </footer>
    </div>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <p className="text-3xl font-semibold">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}
