import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to PlaceNivo to track your DSA progress and daily practice streak.",
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to keep your practice streak going."
      footer={<>New to PlaceNivo? <Link href="/signup" className="link font-semibold">Create a free account</Link></>}
    >
      <LoginForm />
    </AuthCard>
  );
}
