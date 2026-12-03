"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { OAuthButtons } from "./OAuthButtons";
import { Alert, Field, SubmitButton, friendlyError, nextFromUrl } from "./shared";

export function SignupForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name")).trim().slice(0, 80);
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
      setError("Use at least 8 characters with both letters and numbers.");
      return;
    }
    setPending(true);
    setError(null);
    const next = nextFromUrl();
    const { data, error } = await createClient().auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    setPending(false);
    if (error) return setError(friendlyError(error.message));
    // With "Confirm email" on, an existing address returns a user with no identities.
    if (data.user && data.user.identities?.length === 0) {
      return setError("An account with this email already exists. Log in instead.");
    }
    if (data.session) {
      router.replace(next);
      router.refresh();
      return;
    }
    setSentTo(email);
  };

  if (sentTo) {
    return (
      <Alert tone="success">
        Almost done! We sent a confirmation link to <strong>{sentTo}</strong>. Open it on this device to activate your
        account. Check the spam folder if you don&apos;t see it within a minute.
      </Alert>
    );
  }

  return (
    <div className="space-y-5">
      <OAuthButtons />
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Full name" name="name" autoComplete="name" />
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <Field label="Password" name="password" type="password" autoComplete="new-password" minLength={8} hint="At least 8 characters, with letters and numbers." />
        {error && <Alert tone="error">{error}</Alert>}
        <SubmitButton pending={pending}>Create free account</SubmitButton>
      </form>
    </div>
  );
}
