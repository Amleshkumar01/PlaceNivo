import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { ForgotPasswordForm } from "@/components/auth/PasswordForms";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset your PlaceNivo password.",
  robots: { index: false, follow: true },
};

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a link to set a new one."
      footer={<>Remembered it? <Link href="/login" className="link font-semibold">Back to log in</Link></>}
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
