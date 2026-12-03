"use client";

import { useState, type ReactNode } from "react";
import { safeNext } from "@/lib/safeNext";
import { supabaseConfigured } from "@/lib/supabase/config";

export function nextFromUrl(fallback = "/dashboard") {
  return safeNext(new URLSearchParams(window.location.search).get("next"), fallback);
}

export function friendlyError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "Wrong email or password.";
  if (m.includes("email not confirmed")) return "Please confirm your email first. Check your inbox (and spam folder).";
  if (m.includes("rate limit") || m.includes("too many")) return "Too many attempts. Wait a minute and try again.";
  if (m.includes("password should") || m.includes("weak")) return "Choose a stronger password: at least 8 characters with letters and numbers.";
  if (m.includes("different from the old")) return "The new password must be different from the old one.";
  if (m.includes("fetch") || m.includes("network")) return "Network error. Check your internet connection.";
  return message;
}

export function Alert({ tone, children }: { tone: "error" | "success"; children: ReactNode }) {
  const cls = tone === "error" ? "border-rose-200 bg-rose-50 text-rose-800" : "border-emerald-200 bg-emerald-50 text-emerald-800";
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`rounded-xl border p-3 text-sm ${cls}`}>
      {children}
    </p>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={pending || !supabaseConfigured}
      className="btn btn-primary min-h-12 w-full disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Please wait…" : children}
    </button>
  );
}

type FieldProps = { label: string; name: string; type?: string; autoComplete: string; minLength?: number; hint?: string };

export function Field({ label, name, type = "text", autoComplete, minLength, hint }: FieldProps) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
      <span className="relative block">
        <input
          name={name}
          type={isPassword && show ? "text" : type}
          autoComplete={autoComplete}
          required
          minLength={minLength}
          className={`input ${isPassword ? "pr-16" : ""}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-semibold text-brand-600 hover:bg-brand-50"
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </span>
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}
