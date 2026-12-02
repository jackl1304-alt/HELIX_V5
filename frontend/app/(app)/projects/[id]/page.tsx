import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectFileForm } from "@/components/platform-forms";
import { WriteOnly } from "@/components/write-only";
import { formatDateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Projektakte" };

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await prisma.project
    .findUnique({
      where: { id },
      include: {
        organization: { select: { name: true } },
        files: {
          orderBy: { createdAt: "desc" },
          select: { id: true, title: true, fileName: true, mimeType: true, sizeBytes: true, notes: true, createdAt: true },
        },
      },
    })
    .catch(() => null);
  if (!project) notFound();

  return (
    <div className="space-y-8">
      <Link href="/projects" className="text-sm text-teal-700 hover:underline">
        Zurück zu den Projekten
      </Link>
      <div>
        <p className="text-xs text-teal-700">
          {project.code} · {project.organization.name} · {project.status}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{project.name}</h1>
        <p className="mt-2 max-w-3xl text-slate-600">{project.description}</p>
      </div>
      <ul className="divide-y rounded-xl border bg-white">
        {project.files.map((file) => (
          <li key={file.id} className="px-5 py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <a href={`/api/files/${file.id}`} className="font-medium text-teal-800 hover:underline">
                {file.title}
              </a>
              <span className="text-xs text-slate-400">{formatDateTime(file.createdAt)}</span>
            </div>
            <p className="text-sm text-slate-500">
              {file.fileName} · {file.mimeType} · {file.sizeBytes} Bytes
            </p>
            {file.notes ? <p className="mt-1 text-sm text-slate-600">{file.notes}</p> : null}
          </li>
        ))}
        {project.files.length === 0 && <li className="px-5 py-8 text-sm text-slate-500">Noch keine Dateien.</li>}
      </ul>
      <section className="rounded-xl border bg-white p-6">
        <h2 className="mb-4 font-semibold">Datei oder Notiz</h2>
        <WriteOnly>
          <ProjectFileForm projectId={project.id} />
        </WriteOnly>
      </section>
    </div>
  );
}
