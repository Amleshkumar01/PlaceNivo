"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "./AuthProvider";
import { Alert, Field, SubmitButton, friendlyError } from "./shared";

export function ForgotPasswordForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email")).trim();
    setPending(true);
    setError(null);
    const { error } = await createClient().auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    });
    setPending(false);
    if (error) return setError(friendlyError(error.message));
    setSent(true);
  };

  if (sent) {
    // Same message whether or not the account exists, so emails can't be probed.
    return <Alert tone="success">If an account exists for that email, a reset link is on its way. Open it on this device.</Alert>;
  }
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Field label="Email" name="email" type="email" autoComplete="email" />
      {error && <Alert tone="error">{error}</Alert>}
      <SubmitButton pending={pending}>Send reset link</SubmitButton>
    </form>
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const { status } = useAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));
    if (password !== String(form.get("confirm"))) return setError("The two passwords don't match.");
    if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) return setError("Use at least 8 characters with letters and numbers.");
    setPending(true);
    setError(null);
    const { error } = await createClient().auth.updateUser({ password });
    setPending(false);
    if (error) return setError(friendlyError(error.message));
    router.replace("/dashboard");
    router.refresh();
  };

  if (status === "loading") return <p className="text-sm text-slate-500">Checking your reset link…</p>;
  if (status === "signed-out") {
    return (
      <Alert tone="error">
        This reset link is invalid or has expired.{" "}
        <Link href="/forgot-password" className="font-semibold underline">Request a new one</Link>.
      </Alert>
    );
  }
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Field label="New password" name="password" type="password" autoComplete="new-password" minLength={8} hint="At least 8 characters, with letters and numbers." />
      <Field label="Confirm new password" name="confirm" type="password" autoComplete="new-password" minLength={8} />
      {error && <Alert tone="error">{error}</Alert>}
      <SubmitButton pending={pending}>Save new password</SubmitButton>
    </form>
  );
}
