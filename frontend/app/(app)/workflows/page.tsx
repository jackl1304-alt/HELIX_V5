import Link from "next/link";
import { WorkflowForm, WorkflowStatusForm } from "@/components/forms";
import { WriteOnly } from "@/components/write-only";
import { DbBanner } from "@/components/db-banner";
import { StatusBadge } from "@/components/status-badge";
import { readDb } from "@/lib/db";
import { listOrganizations, listWorkflows } from "@/lib/queries";

export const metadata = { title: "Workflows" };

export default async function WorkflowsPage() {
  const [workflows, organizations] = await Promise.all([readDb(listWorkflows), readDb(listOrganizations)]);
  const error = workflows.error ?? organizations.error;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Workflows</h1>
        <p className="mt-1 max-w-3xl text-slate-500">
          Prüfschritte einer Organisation. Die drei Einträge der Demo-Organisation sind Startpunkte für MDR, ISO 13485 und PMS, keine behördlichen Datensätze.
        </p>
      </div>
      <DbBanner message={error} />

      <ul className="grid gap-4 lg:grid-cols-2">
        {(workflows.data ?? []).map((workflow) => (
          <li key={workflow.id} className="space-y-4 rounded-xl border bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-slate-500">{workflow.organization.name}</p>
                <h2 className="mt-1 font-medium">{workflow.name}</h2>
              </div>
              <StatusBadge status={workflow.status} />
            </div>
            {workflow.standards.length > 0 ? (
              <p className="text-sm text-slate-600">
                Normen:{" "}
                {workflow.standards.map((link, index) => (
                  <span key={link.standard.id}>
                    {index > 0 ? ", " : ""}
                    <Link href={`/standards/${link.standard.id}`} className="text-teal-700 hover:underline">
                      {link.standard.number}
                    </Link>
                  </span>
                ))}
              </p>
            ) : null}
            <WriteOnly>
              <WorkflowStatusForm id={workflow.id} status={workflow.status} />
            </WriteOnly>
          </li>
        ))}
        {(workflows.data?.length ?? 0) === 0 && (
          <li className="rounded-xl border border-dashed bg-white px-4 py-8 text-center text-sm text-slate-500 lg:col-span-2">
            Noch keine Workflows.
          </li>
        )}
      </ul>

      <section className="max-w-3xl rounded-xl border bg-white p-6">
        <h2 className="mb-4 font-semibold">Neuer Workflow</h2>
        <WriteOnly>
          <WorkflowForm organizations={organizations.data ?? []} />
        </WriteOnly>
      </section>
    </div>
  );
}
