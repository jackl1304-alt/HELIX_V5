import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HELIX V5 – Regulatory Platform",
  description: "Professionelle Regulatory & Compliance Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <div className="flex min-h-screen">
          <aside className="w-64 bg-slate-900 text-white p-6">
            <div className="text-xl font-semibold tracking-tight">HELIX</div>
            <p className="text-sm text-slate-400 mt-1">Regulatory Platform V5</p>
            <nav className="mt-8 space-y-2 text-sm">
              <a href="/dashboard" className="block py-2 px-3 rounded hover:bg-slate-800">Dashboard</a>
              <a href="/regulations" className="block py-2 px-3 rounded hover:bg-slate-800">Regularien</a>
              <a href="/workflows" className="block py-2 px-3 rounded hover:bg-slate-800">Workflows</a>
              <a href="/knowledge" className="block py-2 px-3 rounded hover:bg-slate-800">Knowledge Base</a>
              <a href="/patents" className="block py-2 px-3 rounded hover:bg-slate-800">EPO Patente</a>
              <a href="/audit" className="block py-2 px-3 rounded hover:bg-slate-800">Audit Trail</a>
            </nav>
          </aside>
          <main className="flex-1 p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
