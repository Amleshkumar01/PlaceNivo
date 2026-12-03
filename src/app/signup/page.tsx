import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { SignupForm } from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "Sign up free",
  description: "Create a free PlaceNivo account to save solved DSA problems and build a daily practice streak.",
  robots: { index: false, follow: true },
};

export default function SignupPage() {
  return (
    <AuthCard
      title="Create your free account"
      subtitle="Save solved problems, build a daily streak and see your year of practice. Free forever."
      footer={<>Already have an account? <Link href="/login" className="link font-semibold">Log in</Link></>}
    >
      <SignupForm />
    </AuthCard>
  );
}
