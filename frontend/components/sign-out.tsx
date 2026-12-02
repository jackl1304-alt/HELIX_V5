"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/" })}
      className="text-sm text-slate-500 underline-offset-2 hover:text-slate-900 hover:underline"
    >
      Abmelden
    </button>
  );
}
