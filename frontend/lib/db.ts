export const DB_UNAVAILABLE =
  "Die Datenbank ist nicht erreichbar. Postgres starten (docker compose up -d oder eigener Server) und im Projektroot npm run db:setup ausführen.";

export async function readDb<T>(query: () => Promise<T>): Promise<{ data: T | null; error: string | null }> {
  try {
    return { data: await query(), error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: DB_UNAVAILABLE };
  }
}
