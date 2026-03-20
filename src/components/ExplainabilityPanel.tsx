import { useState } from "react";
import { ChevronDown, ChevronRight, ExternalLink, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface Source {
  label: string;
  citation: string;
  confidence: number;
}

interface ReasoningStep {
  step: number;
  description: string;
  detail: string;
}

const sources: Source[] = [
  { label: "Indian Oil Corp v. Amritsar Gas", citation: "(1991) 1 SCC 533", confidence: 96 },
  { label: "ONGC v. SAW Pipes", citation: "(2003) 5 SCC 705", confidence: 88 },
  { label: "BALCO v. Kaiser Aluminium", citation: "(2012) 9 SCC 552", confidence: 79 },
];

const reasoningTrace: ReasoningStep[] = [
  { step: 1, description: "Query Analysis", detail: "Parsed case facts to identify key legal issues: breach of contract, enforceability of exclusion clause, commercial dispute between corporate parties." },
  { step: 2, description: "Jurisdiction Mapping", detail: "Identified relevant jurisdiction as Bombay High Court. Cross-referenced with Supreme Court precedents applicable nationwide." },
  { step: 3, description: "Precedent Retrieval", detail: "Retrieved 47 potentially relevant cases from the NyayaAI corpus. Applied semantic similarity scoring and filtered to top 5 by relevance." },
  { step: 4, description: "Ratio Extraction", detail: "Extracted binding principles from shortlisted judgments using NLP-based ratio decidendi identification." },
  { step: 5, description: "Outcome Prediction", detail: "Applied probabilistic model trained on 14,892 commercial court decisions to estimate outcome likelihood." },
];

export function ExplainabilityPanel() {
  const [expandedSteps, setExpandedSteps] = useState<number[]>([]);

  const toggleStep = (step: number) => {
    setExpandedSteps((prev) =>
      prev.includes(step) ? prev.filter((s) => s !== step) : [...prev, step]
    );
  };

  const getConfidenceBadge = (score: number) => {
    if (score >= 90) return "bg-success/15 text-success border-success/20";
    if (score >= 75) return "bg-accent/15 text-accent border-accent/30";
    return "bg-muted text-muted-foreground";
  };

  return (
    <div className="space-y-6">
      {/* Sources */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-success" />
          Cited Sources
        </h4>
        <div className="space-y-2">
          {sources.map((source) => (
            <div key={source.citation} className="flex items-center justify-between p-3 rounded-md border bg-card">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{source.label}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <ExternalLink className="h-3 w-3" />
                  {source.citation}
                </p>
              </div>
              <Badge variant="outline" className={getConfidenceBadge(source.confidence)}>
                {source.confidence}%
              </Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Overall Confidence */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-3">Overall Confidence</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Research Confidence</span>
            <span className="font-semibold text-foreground">87.6%</span>
          </div>
          <Progress value={87.6} className="h-2" />
          <p className="text-xs text-muted-foreground">
            Based on precedent coverage, statute alignment, and factual similarity analysis.
          </p>
        </div>
      </div>

      {/* Reasoning Trace */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-3">Reasoning Trace</h4>
        <div className="space-y-1">
          {reasoningTrace.map((item) => {
            const isExpanded = expandedSteps.includes(item.step);
            return (
              <div key={item.step} className="border rounded-md overflow-hidden">
                <button
                  onClick={() => toggleStep(item.step)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted/50 transition-colors"
                  aria-expanded={isExpanded}
                >
                  {isExpanded ? (
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  )}
                  <span className="text-xs font-mono text-accent font-semibold">
                    {String(item.step).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-foreground font-medium">{item.description}</span>
                </button>
                {isExpanded && (
                  <div className="px-3 pb-3 pl-12 animate-fade-in">
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.detail}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
