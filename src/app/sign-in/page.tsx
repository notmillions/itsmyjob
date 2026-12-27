import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.16),_transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_100%)] px-4">
      <Card className="w-full max-w-md">
        <Badge>Auth.js Prep</Badge>
        <h1 className="mt-4 text-3xl font-semibold text-white">Authentication staging</h1>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          The foundation includes an Auth.js configuration stub, ready for providers, protected
          routes and session storage once environment variables are wired.
        </p>
        <div className="mt-6 space-y-3">
          {[
            "JWT session strategy configured",
            "Provider list intentionally empty",
            "No production secret committed"
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
              {item}
            </div>
          ))}
        </div>
        <div className="mt-6 flex gap-3">
          <Link href="/dashboard">
            <Button>Go to dashboard</Button>
          </Link>
          <Link href="/">
            <Button variant="secondary">Back home</Button>
          </Link>
        </div>
      </Card>
    </main>
  );
}
