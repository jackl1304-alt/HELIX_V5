import { globalSearch, type SearchHit } from "@/lib/search";

export type AssistantAnswer = {
  mode: "model" | "fallback";
  answer: string;
  hits: SearchHit[];
};

function fallbackText(question: string, hits: SearchHit[]): string {
  if (hits.length === 0) {
    return `Zur Frage „${question}“ liegen in Regularien, Rechtsprechung, Vigilanz und Patenten keine Treffer. Ohne HELIX_AI_API_KEY formuliere ich keine freie Antwort.`;
  }
  const lines = hits.slice(0, 5).map((hit) => `• ${hit.kind}: ${hit.title} — ${hit.snippet}`);
    return `Ohne HELIX_AI_API_KEY antworte ich nur mit belegten Treffern aus der Wissensbasis, einschließlich der Normenmetadaten.\n\n${lines.join("\n")}`;
}

export async function askKnowledge(question: string): Promise<AssistantAnswer> {
  const hits = await globalSearch(question);
  const key = process.env.HELIX_AI_API_KEY?.trim();
  if (!key) return { mode: "fallback", answer: fallbackText(question, hits), hits };

  const base = (process.env.HELIX_AI_BASE_URL?.trim() || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.HELIX_AI_MODEL?.trim() || "gpt-4o-mini";
  const context = hits
    .slice(0, 8)
    .map((hit) => `${hit.kind}: ${hit.title}\n${hit.snippet}`)
    .join("\n\n");

  try {
    const response = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content:
              "Du bist der HELIX Regulatory Assistant für MedTech. Antworte auf Deutsch, knapp und nur anhand des gelieferten Kontexts. Wenn der Kontext nicht reicht, sag das deutlich. Erfinde keine Aktenzeichen, Paragraphen oder Melde-IDs.",
          },
          { role: "user", content: `Frage: ${question}\n\nKontext:\n${context || "keine Treffer"}` },
        ],
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) {
      return {
        mode: "fallback",
        answer: `Das Modell hat mit HTTP ${response.status} geantwortet. Unten stehen die Treffer aus der Wissensbasis.\n\n${fallbackText(question, hits)}`,
        hits,
      };
    }
    const payload = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    const answer = payload.choices?.[0]?.message?.content?.trim();
    return { mode: "model", answer: answer || "Das Modell hat keinen Text geliefert.", hits };
  } catch (error) {
    console.error(error);
    return {
      mode: "fallback",
      answer: `Der Modellaufruf ist fehlgeschlagen. Unten stehen die Treffer aus der Wissensbasis.\n\n${fallbackText(question, hits)}`,
      hits,
    };
  }
}
