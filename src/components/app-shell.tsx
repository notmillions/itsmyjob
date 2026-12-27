import type { ReactNode } from "react";
import { BarChart3, BriefcaseBusiness, FileText, Search, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const navigation = [
  { label: "Dashboard", icon: BarChart3 },
  { label: "Resumes", icon: FileText },
  { label: "Job Offers", icon: Search },
  { label: "Applications", icon: BriefcaseBusiness },
  { label: "AI Studio", icon: Sparkles }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.16),_transparent_32%),linear-gradient(180deg,#050816_0%,#0f172a_48%,#020617_100%)] text-white">
      <div className="mx-auto grid min-h-screen max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="rounded-[2rem] border border-white/10 bg-slate-950/75 p-5 shadow-panel backdrop-blur">
          <Badge className="mb-5">SaaS Foundation</Badge>
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">It&apos;s My Job</h1>
            <p className="mt-2 text-sm text-slate-400">
              Cockpit de recherche d&apos;emploi, matching et exécution candidate.
            </p>
          </div>
          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl border border-transparent px-3 py-3 text-sm text-slate-300 transition hover:border-cyan-400/30 hover:bg-cyan-400/8 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </nav>
          <Card className="mt-8 bg-gradient-to-br from-cyan-500/18 to-emerald-400/10">
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">Pilot Task</p>
            <p className="mt-3 text-lg font-semibold">saas-foundation</p>
            <p className="mt-2 text-sm text-slate-300">
              Starter Next.js, Prisma, Auth.js prep, dashboard shell et modèles de base.
            </p>
          </Card>
        </aside>
        <main>{children}</main>
      </div>
    </div>
  );
}
