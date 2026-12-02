import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Norm" };

export default async function StandardDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const standard = await prisma.standard
    .findUnique({
      where: { id },
      include: {
        regulations: { include: { regulation: { select: { id: true, code: true, title: true, officialUrl: true } } } },
        workflows: { include: { workflow: { select: { id: true, name: true, status: true } } } },
      },
    })
    .catch(() => null);
  if (!standard) notFound();

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Link href="/standards" className="text-sm text-teal-700 hover:underline">
        Zurück zur Liste
      </Link>
      <div>
        <p className="text-xs text-teal-700">
          {standard.body} · {standard.edition}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{standard.number}</h1>
        <p className="mt-2 text-lg text-slate-700">{standard.title}</p>
      </div>
      <dl className="grid gap-4 rounded-xl border bg-white p-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-slate-400">MDR</dt>
          <dd>{standard.harmonisationMdr}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-400">IVDR</dt>
          <dd>{standard.harmonisationIvdr}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs text-slate-400">Amtsblatt</dt>
          <dd>{standard.ojReference || "Keine Referenz im Amtsblatt unter MDR oder IVDR."}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs text-slate-400">FDA</dt>
          <dd>{standard.fdaRecognition || "Keine FDA-Anerkennung hinterlegt."}</dd>
        </div>
      </dl>
      <p className="leading-7 text-slate-700">{standard.summary}</p>
      <a href={standard.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex text-sm font-medium text-teal-700 hover:underline">
        Bezugsquelle öffnen
      </a>
      <section>
        <h2 className="font-semibold">Verknüpfte Regularien</h2>
        <ul className="mt-2 space-y-2 text-sm">
          {standard.regulations.map((link) => (
            <li key={link.regulation.id}>
              <a href={link.regulation.officialUrl} target="_blank" rel="noopener noreferrer" className="text-teal-800 hover:underline">
                {link.regulation.code}
              </a>
              <span className="text-slate-500"> · {link.regulation.title}</span>
            </li>
          ))}
          {standard.regulations.length === 0 && <li className="text-slate-500">Keine Verknüpfung.</li>}
        </ul>
      </section>
      <section>
        <h2 className="font-semibold">Verknüpfte Workflows</h2>
        <ul className="mt-2 space-y-2 text-sm">
          {standard.workflows.map((link) => (
            <li key={link.workflow.id}>
              <Link href="/workflows" className="text-teal-800 hover:underline">
                {link.workflow.name}
              </Link>
              <span className="text-slate-500"> · {link.workflow.status}</span>
            </li>
          ))}
          {standard.workflows.length === 0 && <li className="text-slate-500">Keine Verknüpfung.</li>}
        </ul>
      </section>
    </article>
  );
}
