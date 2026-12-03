import type { ReactNode } from "react";
import { supabaseConfigured } from "@/lib/supabase/config";

export function AuthCard({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <section className="bg-hero relative overflow-hidden">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container-page relative flex justify-center py-12 sm:py-16">
        <div className="card w-full max-w-md p-6 sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
          {!supabaseConfigured && (
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              Login is not configured yet. Add the Supabase keys to <code>.env.local</code> and restart the dev server.
            </p>
          )}
          <div className="mt-6">{children}</div>
          {footer && <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">{footer}</div>}
        </div>
      </div>
    </section>
  );
}
