import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const metrics = [
  { label: "Tracked applications", value: "18", note: "+4 this week" },
  { label: "High-fit matches", value: "6", note: "2 above 85/100" },
  { label: "Generated documents", value: "14", note: "cover letters + tailored CVs" }
];

const events = [
  "Resume parsed and normalized",
  "3 new offers imported from target companies",
  "MatchAnalysis refreshed after role preference update",
  "Follow-up reminders scheduled for 2 active applications"
];

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <Card className="bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/40">
            <Badge>Mission Control</Badge>
            <h2 className="mt-4 text-4xl font-semibold">Dashboard candidat orienté action.</h2>
            <p className="mt-4 max-w-2xl text-slate-300">
              La fondation expose déjà la structure cockpit, le pipeline métier et les modèles
              centraux qui porteront le matching, la génération et le suivi.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-sm text-slate-400">{metric.label}</p>
                  <p className="mt-2 text-3xl font-semibold">{metric.value}</p>
                  <p className="mt-2 text-sm text-cyan-200">{metric.note}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Core Models</p>
            <div className="mt-5 grid gap-3">
              {[
                "User",
                "Resume",
                "JobOffer",
                "Application",
                "ApplicationEvent",
                "GeneratedDocument",
                "MatchAnalysis"
              ].map((model) => (
                <div key={model} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                  {model}
                </div>
              ))}
            </div>
          </Card>
        </section>
        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Main Actions</p>
            <div className="mt-5 grid gap-3">
              {[
                "Importer un CV",
                "Ajouter une offre cible",
                "Lancer un matching",
                "Générer une lettre personnalisée",
                "Planifier une relance"
              ].map((action) => (
                <div key={action} className="rounded-2xl border border-cyan-400/20 bg-cyan-400/8 px-4 py-3 text-sm text-cyan-100">
                  {action}
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Application Timeline</p>
            <div className="mt-5 space-y-3">
              {events.map((event, index) => (
                <div key={event} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/15 text-sm text-cyan-200">
                    {index + 1}
                  </div>
                  <p className="text-sm text-slate-200">{event}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </div>
    </AppShell>
  );
}
