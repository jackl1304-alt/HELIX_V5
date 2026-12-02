import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { Sidebar } from "@/components/sidebar";
import { SignOutButton } from "@/components/sign-out";
import { roleLabel } from "@/lib/access";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-end gap-4 border-b bg-white px-4 py-3 text-sm md:px-8">
          <span className="text-slate-600">
            {session?.user?.email} · {roleLabel(session?.user?.role)}
          </span>
          <SignOutButton />
        </div>
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
