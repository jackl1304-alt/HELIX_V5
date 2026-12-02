import Link from "next/link";
import { configuredSsoProviders } from "@/auth";
import { LoginForm } from "@/components/login-form";
import { LogoMark } from "@/components/logo-mark";

export const metadata = { title: "Anmeldung" };

function safeCallback(value: string | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/dashboard";
  return value;
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string }> }) {
  const params = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6 py-16">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <LogoMark />
          <span className="font-semibold tracking-tight">HELIX</span>
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Anmelden</h1>
        <p className="mt-2 text-sm text-slate-500">
          Seed-Konten nach <code className="text-slate-700">npm run db:seed</code>: marco@helix.local (Admin) und
          viewer@helix.local (Leser). Passwort jeweils helix-local. Ein erneuter Seed setzt diese Passwörter zurück.
          Microsoft, Google und ein Unternehmens-IdP erscheinen hier, sobald ihre Variablen gesetzt sind. Neue
          SSO-Konten werden der ersten Organisation als Leser zugeordnet. Ein Admin ändert die Rolle danach unter Rollen.
        </p>
        <div className="mt-8 rounded-xl border bg-white p-6 shadow-sm">
          <LoginForm callbackUrl={safeCallback(params.callbackUrl)} providers={configuredSsoProviders()} />
        </div>
      </div>
    </div>
  );
}
