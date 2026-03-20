import { useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { Download, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ConfidenceBadge } from "@/components/ConfidenceBadge";
import { ExplainabilityPanel } from "@/components/ExplainabilityPanel";
import { LoadingSteps } from "@/components/LoadingSteps";
import { samplePrecedents } from "@/data/dummyData";
import type { Precedent } from "@/data/dummyData";

export default function Results() {
  const location = useLocation();
  const showLoading = location.state?.loading === true;
  const [loading, setLoading] = useState(showLoading);
  const [selected, setSelected] = useState<Precedent>(samplePrecedents[0]);

  const handleLoadingComplete = useCallback(() => setLoading(false), []);

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        <LoadingSteps onComplete={handleLoadingComplete} />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-heading font-bold text-foreground">Research Results</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {samplePrecedents.length} relevant precedents identified · Bombay High Court
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Bookmark className="h-3.5 w-3.5" /> Save
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-3.5 w-3.5" /> Export PDF
          </Button>
        </div>
      </div>

      {/* Split Layout */}
      <div className="grid lg:grid-cols-[340px_1fr] gap-6">
        {/* Left Panel — Precedent List */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Ranked Precedents
          </h3>
          {samplePrecedents.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelected(p)}
              className={`w-full text-left p-3.5 rounded-lg border transition-all ${
                selected.id === p.id
                  ? "border-primary/30 bg-primary/5 shadow-sm"
                  : "border-border hover:border-primary/20 hover:bg-muted/30"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <p className="text-sm font-semibold text-foreground leading-snug line-clamp-2">
                  {p.caseName}
                </p>
                <ConfidenceBadge score={p.relevanceScore} />
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{p.court}</span>
                <span>·</span>
                <span>{p.year}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Right Panel — Tabbed Detail */}
        <Card className="overflow-hidden">
          <div className="p-5 border-b bg-muted/30">
            <h2 className="text-base font-heading font-bold text-foreground">{selected.caseName}</h2>
            <p className="text-xs text-muted-foreground mt-1">
              {selected.court} · {selected.year} · {selected.citation}
            </p>
          </div>
          <CardContent className="p-0">
            <Tabs defaultValue="summary" className="w-full">
              <TabsList className="w-full justify-start rounded-none border-b bg-transparent px-5 h-auto py-0 gap-0">
                {["Summary", "Ratio Decidendi", "Statutes", "Predictions", "Explainability"].map((tab) => (
                  <TabsTrigger
                    key={tab}
                    value={tab.toLowerCase().replace(" ", "-")}
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-3 text-xs font-medium"
                  >
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* Summary */}
              <TabsContent value="summary" className="p-5 space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Case Summary</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{selected.summary}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Key Findings</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      The exclusion clause was freely negotiated and enforceable between commercial parties.
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      Court favored upholding contractual autonomy over equitable intervention.
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      Damages were limited to the quantum specified in the contract terms.
                    </li>
                  </ul>
                </div>
              </TabsContent>

              {/* Ratio Decidendi */}
              <TabsContent value="ratio-decidendi" className="p-5">
                <h4 className="text-sm font-semibold text-foreground mb-3">Extracted Legal Principles</h4>
                <ul className="space-y-3">
                  {selected.ratioPrinciples.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <Badge variant="outline" className="shrink-0 text-[10px] mt-0.5 font-mono">
                        {String(i + 1).padStart(2, "0")}
                      </Badge>
                      <span className="text-muted-foreground leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>

              {/* Statutes */}
              <TabsContent value="statutes" className="p-5">
                <h4 className="text-sm font-semibold text-foreground mb-3">Relevant Statutory Provisions</h4>
                <div className="space-y-2">
                  {selected.statutes.map((s, i) => (
                    <div key={i} className="flex items-center gap-2 py-2 px-3 rounded-md border bg-muted/30">
                      <span className="text-sm text-foreground">{s}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Predictions */}
              <TabsContent value="predictions" className="p-5 space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-3">Outcome Probability</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">In Favour of Plaintiff</span>
                        <span className="font-semibold text-success">67%</span>
                      </div>
                      <Progress value={67} className="h-2.5" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">In Favour of Defendant</span>
                        <span className="font-semibold text-foreground">24%</span>
                      </div>
                      <Progress value={24} className="h-2.5" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Settlement / Mediation</span>
                        <span className="font-semibold text-accent">9%</span>
                      </div>
                      <Progress value={9} className="h-2.5" />
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-3">Estimated Timeline</h4>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      { label: "Filing to First Hearing", value: "2–4 weeks" },
                      { label: "Evidence & Arguments", value: "3–6 months" },
                      { label: "Final Disposal", value: "8–14 months" },
                    ].map((t) => (
                      <div key={t.label} className="border rounded-lg p-3">
                        <p className="text-lg font-bold text-foreground font-heading">{t.value}</p>
                        <p className="text-[10px] text-muted-foreground mt-1">{t.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Explainability */}
              <TabsContent value="explainability" className="p-5">
                <ExplainabilityPanel />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
