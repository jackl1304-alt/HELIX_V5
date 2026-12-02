"use client";

import { useActionState } from "react";
import { addProjectFile, askAssistant, createApproval, createProject, markAlertRead, updateMemberRole } from "@/app/platform-actions";
import type { ActionResult } from "@/lib/action-result";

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

const statuses = ["Vorbereitung", "Eingereicht", "In Prüfung", "Nachforderung", "Zugelassen"];

export function ApprovalForm({ organizations }: { organizations: { id: string; name: string }[] }) {
  const [state, formAction, pending] = useActionState(createApproval, null);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="productName" className="mb-1 block text-sm font-medium">
          Produkt
        </label>
        <input id="productName" name="productName" required minLength={3} className={inputClass} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pathway" className="mb-1 block text-sm font-medium">
            Weg
          </label>
          <input id="pathway" name="pathway" required minLength={2} placeholder="IVDR Klasse C" className={inputClass} />
        </div>
        <div>
          <label htmlFor="jurisdiction" className="mb-1 block text-sm font-medium">
            Jurisdiktion
          </label>
          <input id="jurisdiction" name="jurisdiction" required minLength={2} placeholder="EU" className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="status" className="mb-1 block text-sm font-medium">
          Status
        </label>
        <select id="status" name="status" className={inputClass} defaultValue="Vorbereitung">
          {statuses.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="officialUrl" className="mb-1 block text-sm font-medium">
          Amtliche Quelle (optional)
        </label>
        <input id="officialUrl" name="officialUrl" type="url" className={inputClass} placeholder="https://" />
      </div>
      <div>
        <label htmlFor="notes" className="mb-1 block text-sm font-medium">
          Notiz
        </label>
        <textarea id="notes" name="notes" required minLength={10} rows={3} className={inputClass} />
      </div>
      <div>
        <label htmlFor="organizationId" className="mb-1 block text-sm font-medium">
          Organisation
        </label>
        <select id="organizationId" name="organizationId" required className={inputClass} defaultValue={organizations[0]?.id ?? ""}>
          {organizations.map((org) => (
            <option key={org.id} value={org.id}>
              {org.name}
            </option>
          ))}
        </select>
      </div>
      <Feedback state={state} />
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? "Speichert…" : "Vorgang anlegen"}
      </button>
    </form>
  );
}

export function ProjectForm({ organizations }: { organizations: { id: string; name: string }[] }) {
  const [state, formAction, pending] = useActionState(createProject, null);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="project-name" className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input id="project-name" name="name" required minLength={3} className={inputClass} />
      </div>
      <div>
        <label htmlFor="project-code" className="mb-1 block text-sm font-medium">
          Kürzel
        </label>
        <input id="project-code" name="code" required minLength={2} className={inputClass} placeholder="P200-TD" />
      </div>
      <div>
        <label htmlFor="project-description" className="mb-1 block text-sm font-medium">
          Beschreibung
        </label>
        <textarea id="project-description" name="description" required minLength={10} rows={3} className={inputClass} />
      </div>
      <div>
        <label htmlFor="project-org" className="mb-1 block text-sm font-medium">
          Organisation
        </label>
        <select id="project-org" name="organizationId" required className={inputClass} defaultValue={organizations[0]?.id ?? ""}>
          {organizations.map((org) => (
            <option key={org.id} value={org.id}>
              {org.name}
            </option>
          ))}
        </select>
      </div>
      <Feedback state={state} />
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? "Speichert…" : "Projekt anlegen"}
      </button>
    </form>
  );
}

export function ProjectFileForm({ projectId }: { projectId: string }) {
  const [state, formAction, pending] = useActionState(addProjectFile, null);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="projectId" value={projectId} />
      <div>
        <label htmlFor="file-title" className="mb-1 block text-sm font-medium">
          Titel
        </label>
        <input id="file-title" name="title" required minLength={3} className={inputClass} />
      </div>
      <div>
        <label htmlFor="file" className="mb-1 block text-sm font-medium">
          Datei, bis 1,5 MB
        </label>
        <input id="file" name="file" type="file" className="text-sm" />
      </div>
      <div>
        <label htmlFor="file-notes" className="mb-1 block text-sm font-medium">
          Notiz, falls keine Datei
        </label>
        <textarea id="file-notes" name="notes" rows={3} className={inputClass} />
      </div>
      <Feedback state={state} />
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? "Speichert…" : "Zur Akte legen"}
      </button>
    </form>
  );
}

const memberRoles = [
  { value: "ADMIN", label: "Admin" },
  { value: "REGULATORY_MANAGER", label: "Regulatory Manager" },
  { value: "COMPLIANCE_OFFICER", label: "Compliance" },
  { value: "VIEWER", label: "Leser" },
];

export function RoleForm({ membershipId, role }: { membershipId: string; role: string }) {
  const [state, formAction, pending] = useActionState(updateMemberRole, null);

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="membershipId" value={membershipId} />
      <label htmlFor={`role-${membershipId}`} className="sr-only">
        Rolle
      </label>
      <select id={`role-${membershipId}`} name="role" defaultValue={role} className={inputClass}>
        {memberRoles.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? "Speichert…" : "Speichern"}
      </button>
      {state ? <span className={state.ok ? "text-sm text-teal-700" : "text-sm text-red-700"}>{state.message}</span> : null}
    </form>
  );
}

export function MarkReadForm({ id }: { id: string }) {
  const [state, formAction, pending] = useActionState(markAlertRead, null);

  return (
    <form action={formAction} className="flex items-center gap-3">
      <input type="hidden" name="id" value={id} />
      <button type="submit" disabled={pending} className="text-sm text-teal-700 underline-offset-2 hover:underline">
        {pending ? "…" : "Gelesen"}
      </button>
      {state && !state.ok ? <span className="text-sm text-red-700">{state.message}</span> : null}
    </form>
  );
}

type AssistantState = { answer: string; mode: string; hits?: { kind: string; id: string; title: string; snippet: string; href: string }[] } | null;

export function AssistantForm() {
  const [state, formAction, pending] = useActionState(askAssistant, null as AssistantState);

  return (
    <div className="space-y-6">
      <form action={formAction} className="space-y-4">
        <label htmlFor="question" className="mb-1 block text-sm font-medium">
          Frage an die Wissensbasis
        </label>
        <textarea
          id="question"
          name="question"
          required
          minLength={3}
          rows={3}
          className={inputClass}
          placeholder="Welche Pflichten hat eine benannte Stelle nach dem EuGH?"
        />
        <button type="submit" disabled={pending} className={buttonClass}>
          {pending ? "Sucht…" : "Fragen"}
        </button>
      </form>
      {state ? (
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">{state.mode === "model" ? "Modell" : "Wissensbasis"}</p>
          <pre className="whitespace-pre-wrap rounded-xl border bg-slate-50 p-4 text-sm leading-6">{state.answer}</pre>
          <ul className="space-y-2">
            {(state.hits ?? []).map((hit) => (
              <li key={`${hit.kind}-${hit.id}`}>
                <a href={hit.href} className="text-sm font-medium text-teal-800 hover:underline">
                  {hit.kind}: {hit.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
