"use client";

import Link from "next/link";
import { Suspense, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { OAuthButtons } from "./OAuthButtons";
import { Alert, Field, SubmitButton, friendlyError, nextFromUrl } from "./shared";

function LinkErrorInner() {
  const params = useSearchParams();
  if (params.get("error") !== "link") return null;
  return <Alert tone="error">That sign-in link is invalid or has expired. Please try again.</Alert>;
}

export function LoginForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setPending(true);
    setError(null);
    const { error } = await createClient().auth.signInWithPassword({
      email: String(form.get("email")).trim(),
      password: String(form.get("password")),
    });
    if (error) {
      setError(friendlyError(error.message));
      setPending(false);
      return;
    }
    router.replace(nextFromUrl());
    router.refresh();
  };

  return (
    <div className="space-y-5">
      <Suspense fallback={null}>
        <LinkErrorInner />
      </Suspense>
      <OAuthButtons />
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <Field label="Password" name="password" type="password" autoComplete="current-password" />
        <div className="text-right">
          <Link href="/forgot-password" className="text-sm font-medium text-brand-600 hover:underline">Forgot password?</Link>
        </div>
        {error && <Alert tone="error">{error}</Alert>}
        <SubmitButton pending={pending}>Log in</SubmitButton>
      </form>
    </div>
  );
}
