"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { displayName, useAuth } from "./AuthProvider";

/** Streak pill + account menu when signed in; Log in / Sign up when signed out. */
export function HeaderAccount() {
  const { status, user, streak, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Same width as the signed-out buttons, so the header doesn't jump while loading.
  if (status === "loading") return <span className="hidden h-10 w-40 sm:block" aria-hidden="true" />;

  if (status === "signed-out") {
    return (
      <>
        <Link href="/login" className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:text-brand-700 sm:inline-flex">
          Log in
        </Link>
        <Link href="/signup" className="btn btn-primary hidden min-h-10 py-2 text-sm sm:inline-flex">
          Sign up free
        </Link>
      </>
    );
  }

  const name = displayName(user);
  const days = streak?.current ?? 0;
  const hot = streak?.doneToday ?? false;

  return (
    <>
      <Link
        href="/dashboard"
        title={hot ? "Streak: done for today" : "Practise today to keep your streak"}
        className={`inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-bold ring-1 ${hot ? "bg-orange-50 text-orange-600 ring-orange-200" : "bg-slate-50 text-slate-500 ring-slate-200"}`}
      >
        <Icon name="flame" className="h-5 w-5" />
        {days}
        <span className="sr-only"> day streak</span>
      </Link>
      <div ref={ref} className="relative hidden sm:block">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label="Account menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-accent-600 text-sm font-bold text-white"
        >
          {name.slice(0, 1).toUpperCase()}
        </button>
        {open && (
          <div role="menu" className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
            <p className="truncate px-3 py-2 text-sm font-semibold text-brand-900">{name}</p>
            <p className="truncate px-3 pb-2 text-xs text-slate-500">{user?.email}</p>
            <Link role="menuitem" href="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
              <Icon name="user" className="h-4 w-4" /> My dashboard
            </Link>
            <button role="menuitem" type="button" onClick={() => { setOpen(false); signOut(); }} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50">
              <Icon name="logout" className="h-4 w-4" /> Sign out
            </button>
          </div>
        )}
      </div>
    </>
  );
}

/** Account links for the mobile menu. */
export function MobileAccountLinks({ onNavigate }: { onNavigate: () => void }) {
  const { status, signOut } = useAuth();
  if (status === "loading") return null;
  if (status === "signed-out") {
    return (
      <li className="grid grid-cols-2 gap-2 pt-2 sm:col-span-2">
        <Link href="/login" onClick={onNavigate} className="btn btn-secondary">Log in</Link>
        <Link href="/signup" onClick={onNavigate} className="btn btn-primary">Sign up free</Link>
      </li>
    );
  }
  return (
    <li className="grid grid-cols-2 gap-2 pt-2 sm:col-span-2">
      <Link href="/dashboard" onClick={onNavigate} className="btn btn-secondary">My dashboard</Link>
      <button type="button" onClick={() => { onNavigate(); signOut(); }} className="btn btn-secondary">Sign out</button>
    </li>
  );
}
