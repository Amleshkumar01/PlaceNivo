"use client";

import { useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Icon } from "@/components/Icon";

export function SignOutButton({ className = "btn btn-secondary" }: { className?: string }) {
  const { signOut } = useAuth();
  const [pending, setPending] = useState(false);
  return (
    <button
      type="button"
      className={className}
      disabled={pending}
      onClick={async () => {
        setPending(true);
        await signOut();
      }}
    >
      <Icon name="logout" className="h-4 w-4" /> {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
