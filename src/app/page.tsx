import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const pillars = [
  "Ingestion CV et offres",
  "Matching explicable",
  "Documents générés",
  "Suivi des candidatures",
  "Coaching et prochaines actions"
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_55%,#020617_100%)] px-4 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid-fade rounded-[2rem] border border-white/10 px-6 py-10 shadow-panel sm:px-10">
          <Badge>Greenfield Dogfooding</Badge>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Le cockpit central pour piloter toute une recherche d&apos;emploi.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                It&apos;s My Job unifie CV, offres, matching, candidatures, coaching et automatisations
                maîtrisées dans une seule plateforme SaaS.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/dashboard">
                  <Button>
                    Ouvrir le dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/sign-in">
                  <Button variant="secondary">Préparer l&apos;auth</Button>
                </Link>
              </div>
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {pillars.map((pillar) => (
                  <div key={pillar} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </div>
            <Card className="bg-slate-950/80">
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Pipeline</p>
                <Sparkles className="h-5 w-5 text-cyan-300" />
              </div>
              <div className="mt-6 space-y-4">
                {[
                  ["Capture", "CV, profil, objectifs et signaux de marché"],
                  ["Normalize", "Offres, documents et données candidats structurés"],
                  ["Match", "Score, preuves, écarts et recommandations actionnables"],
                  ["Generate", "Lettres et CV adaptés par opportunité"],
                  ["Track", "Statuts, relances, timeline et analytics"]
                ].map(([title, copy], index) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-500">0{index + 1}</p>
                    <p className="mt-1 text-lg font-medium text-white">{title}</p>
                    <p className="mt-2 text-sm text-slate-300">{copy}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
