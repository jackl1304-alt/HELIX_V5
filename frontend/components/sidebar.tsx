"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Bot, BookMarked, ClipboardList, FileSearch, FolderOpen, GitBranch, LayoutDashboard, Library, Scale, ScrollText, Search, ShieldAlert, Users } from "lucide-react";
import { LogoMark } from "@/components/logo-mark";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/regulations", label: "Regularien", icon: Scale },
  { href: "/knowledge", label: "Knowledge Base", icon: Library },
  { href: "/standards", label: "Normen", icon: BookMarked },
  { href: "/patents", label: "EPO Patente", icon: FileSearch },
  { href: "/vigilance", label: "Vigilanz", icon: ShieldAlert },
  { href: "/cases", label: "Rechtsprechung", icon: Scale },
  { href: "/approvals", label: "Zulassungen", icon: ClipboardList },
  { href: "/projects", label: "Projektakten", icon: FolderOpen },
  { href: "/alerts", label: "Hinweise", icon: Bell },
  { href: "/search", label: "Suche", icon: Search },
  { href: "/assistant", label: "Assistent", icon: Bot },
  { href: "/workflows", label: "Workflows", icon: GitBranch },
  { href: "/audit", label: "Audit Trail", icon: ScrollText },
  { href: "/team", label: "Rollen", icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="shrink-0 bg-slate-900 text-white md:min-h-screen md:w-64">
      <div className="flex items-center gap-3 px-4 py-4 md:px-6 md:py-6">
        <LogoMark />
        <div>
          <Link href="/" className="text-lg font-semibold tracking-tight">
            HELIX
          </Link>
          <p className="text-xs text-slate-400">Regulatory Platform V5</p>
        </div>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:block md:space-y-1 md:px-4 md:pb-6">
        {links.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm ${
                active ? "bg-slate-800 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
