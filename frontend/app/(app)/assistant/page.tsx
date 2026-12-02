import { AssistantForm } from "@/components/platform-forms";

export const metadata = { title: "Assistent" };

export default function AssistantPage() {
  const configured = Boolean(process.env.HELIX_AI_API_KEY?.trim());

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Assistent</h1>
        <p className="mt-1 text-slate-500">
          {configured
            ? "Ein Modellschlüssel ist gesetzt. Antworten bleiben an die Treffer der Wissensbasis gebunden."
            : "Kein HELIX_AI_API_KEY. Der Assistent nennt nur Treffer aus Regularien, Normen, Rechtsprechung, Vigilanz und Patenten."}
        </p>
      </div>
      <section className="rounded-xl border bg-white p-6">
        <AssistantForm />
      </section>
    </div>
  );
}
