"use client";

import { useActionState } from "react";
import { createOrganization, createRegulation, createWorkflow, logComplianceAction, updateWorkflowStatus } from "@/app/actions";
import type { ActionResult } from "@/lib/action-result";
import { WORKFLOW_STATUSES } from "@/lib/workflow";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-teal-600/30 focus:ring-2";
const buttonClass =
  "rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60";

function Feedback({ state }: { state: ActionResult | null }) {
  if (!state) return null;
  return (
    <p className={state.ok ? "text-sm text-teal-700" : "text-sm text-red-700"} role="status">
      {state.message}
    </p>
  );
}

export function OrganizationForm() {
  const [state, formAction, pending] = useActionState(createOrganization, null);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="org-name" className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input id="org-name" name="name" required minLength={2} className={inputClass} placeholder="z. B. Helix MedTech GmbH" />
      </div>
      <Feedback state={state} />
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? "Speichert…" : "Organisation erstellen"}
      </button>
    </form>
  );
}

export function RegulationForm({ organizations }: { organizations: { id: string; name: string }[] }) {
  const [state, formAction, pending] = useActionState(createRegulation, null);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="reg-title" className="mb-1 block text-sm font-medium">
          Titel
        </label>
        <input id="reg-title" name="title" required minLength={3} className={inputClass} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="reg-code" className="mb-1 block text-sm font-medium">
            Code
          </label>
          <input id="reg-code" name="code" required minLength={2} placeholder="EU 2017/746" className={inputClass} />
        </div>
        <div>
          <label htmlFor="reg-version" className="mb-1 block text-sm font-medium">
            Version
          </label>
          <input id="reg-version" name="version" defaultValue="1.0" required className={inputClass} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="reg-jurisdiction" className="mb-1 block text-sm font-medium">
            Jurisdiktion
          </label>
          <input id="reg-jurisdiction" name="jurisdiction" required minLength={2} placeholder="EU" className={inputClass} />
        </div>
        <div>
          <label htmlFor="reg-org" className="mb-1 block text-sm font-medium">
            Bereich
          </label>
          <select id="reg-org" name="organizationId" className={inputClass} defaultValue="">
            <option value="">Globale Wissensbasis</option>
            {organizations.map((org) => (
              <option key={org.id} value={org.id}>
                {org.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="reg-url" className="mb-1 block text-sm font-medium">
          Offizielle URL
        </label>
        <input id="reg-url" name="officialUrl" type="url" required placeholder="https://" className={inputClass} />
      </div>
      <div>
        <label htmlFor="reg-summary" className="mb-1 block text-sm font-medium">
          Zusammenfassung
        </label>
        <textarea id="reg-summary" name="summary" required minLength={10} className={`${inputClass} h-28`} />
      </div>
      <div>
        <label htmlFor="reg-citation" className="mb-1 block text-sm font-medium">
          Quellenangabe
        </label>
        <input id="reg-citation" name="sourceCitation" required minLength={3} className={inputClass} />
      </div>
      <Feedback state={state} />
      <button type="submit" disabled={pending} className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700 disabled:opacity-60">
        {pending ? "Speichert…" : "Regulierung speichern"}
      </button>
    </form>
  );
}

export function AuditForm() {
  const [state, formAction, pending] = useActionState(logComplianceAction, null);

  return (
    <form action={formAction} className="max-w-xl space-y-4 rounded-xl border bg-white p-6">
      <div>
        <label htmlFor="audit-action" className="mb-1 block text-sm font-medium">
          Aktion
        </label>
        <input id="audit-action" name="action" required minLength={2} placeholder="REVIEW_COMPLETED" className={inputClass} />
      </div>
      <div>
        <label htmlFor="audit-entity" className="mb-1 block text-sm font-medium">
          Entity-ID
        </label>
        <input id="audit-entity" name="entityId" required placeholder="EU 2017/745" className={inputClass} />
      </div>
      <Feedback state={state} />
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? "Speichert…" : "Audit-Eintrag schreiben"}
      </button>
    </form>
  );
}

export function WorkflowForm({ organizations }: { organizations: { id: string; name: string }[] }) {
  const [state, formAction, pending] = useActionState(createWorkflow, null);

  if (organizations.length === 0) {
    return <p className="text-sm text-slate-500">Zuerst im Dashboard eine Organisation anlegen.</p>;
  }

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="wf-name" className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input id="wf-name" name="name" required minLength={3} className={inputClass} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="wf-status" className="mb-1 block text-sm font-medium">
            Status
          </label>
          <select id="wf-status" name="status" className={inputClass} defaultValue="Offen">
            {WORKFLOW_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="wf-org" className="mb-1 block text-sm font-medium">
            Organisation
          </label>
          <select id="wf-org" name="organizationId" className={inputClass} defaultValue={organizations[0]?.id}>
            {organizations.map((org) => (
              <option key={org.id} value={org.id}>
                {org.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <Feedback state={state} />
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? "Speichert…" : "Workflow anlegen"}
      </button>
    </form>
  );
}

export function WorkflowStatusForm({ id, status }: { id: string; status: string }) {
  const [state, formAction, pending] = useActionState(updateWorkflowStatus, null);

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <label htmlFor={`status-${id}`} className="sr-only">
        Status
      </label>
      <select id={`status-${id}`} name="status" defaultValue={status} className="w-40 shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm">
        {WORKFLOW_STATUSES.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? "Speichert…" : "Status setzen"}
      </button>
      <Feedback state={state} />
    </form>
  );
}
