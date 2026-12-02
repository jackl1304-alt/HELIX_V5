import Link from "next/link";
import { ProjectForm } from "@/components/platform-forms";
import { DbBanner } from "@/components/db-banner";
import { StatusBadge } from "@/components/status-badge";
import { WriteOnly } from "@/components/write-only";
import { listOrganizations } from "@/lib/queries";
import { prisma } from "@/lib/prisma";
import { readDb } from "@/lib/db";

export const metadata = { title: "Projektakten" };

export default async function ProjectsPage() {
  const { data, error } = await readDb(() =>
    prisma.project.findMany({
      orderBy: { updatedAt: "desc" },
      include: { organization: { select: { name: true } }, _count: { select: { files: true } } },
    }),
  );
  const organizations = await readDb(listOrganizations);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Projektakten</h1>
        <p className="mt-1 max-w-3xl text-slate-500">
          Dateien liegen in der Datenbank, damit sie auf Vercel und Neon erhalten bleiben. Bis 1,5 MB pro Datei. Ohne
          Upload reicht eine Notiz.
        </p>
      </div>
      <DbBanner message={error} />
      <ul className="divide-y rounded-xl border bg-white">
        {(data ?? []).map((project) => (
          <li key={project.id} className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
            <div>
              <p className="text-xs text-teal-700">
                {project.code} · {project.organization.name} · {project._count.files} Dateien
              </p>
              <Link href={`/projects/${project.id}`} className="font-medium hover:underline">
                {project.name}
              </Link>
              <p className="max-w-2xl text-sm text-slate-500">{project.description}</p>
            </div>
            <StatusBadge status={project.status} />
          </li>
        ))}
        {(data?.length ?? 0) === 0 && <li className="px-5 py-8 text-sm text-slate-500">Noch keine Projekte.</li>}
      </ul>
      <section className="rounded-xl border bg-white p-6">
        <h2 className="mb-4 font-semibold">Neues Projekt</h2>
        <WriteOnly>
          <ProjectForm organizations={organizations.data ?? []} />
        </WriteOnly>
      </section>
    </div>
  );
}
