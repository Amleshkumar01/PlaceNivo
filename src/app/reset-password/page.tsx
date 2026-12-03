import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";
import { ResetPasswordForm } from "@/components/auth/PasswordForms";

export const metadata: Metadata = {
  title: "Set a new password",
  description: "Choose a new password for your PlaceNivo account.",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <AuthCard title="Set a new password" subtitle="Choose a password you haven't used here before.">
      <ResetPasswordForm />
    </AuthCard>
  );
}
