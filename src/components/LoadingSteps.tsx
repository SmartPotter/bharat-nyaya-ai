import { useState, useEffect } from "react";
import { Check, Loader2 } from "lucide-react";

const steps = [
  "Parsing case facts…",
  "Identifying legal issues…",
  "Searching precedent database…",
  "Ranking relevant judgments…",
  "Extracting ratio decidendi…",
  "Generating research brief…",
];

interface LoadingStepsProps {
  onComplete: () => void;
}

export function LoadingSteps({ onComplete }: LoadingStepsProps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < steps.length) {
      const timer = setTimeout(() => setCurrentStep((s) => s + 1), 900);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(onComplete, 400);
      return () => clearTimeout(timer);
    }
  }, [currentStep, onComplete]);

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-full max-w-md space-y-1">
        <h2 className="font-heading text-lg font-bold text-foreground mb-6 text-center">
          Analyzing Case…
        </h2>
        {steps.map((step, i) => (
          <div
            key={step}
            className="flex items-center gap-3 py-2 px-3 rounded-md transition-colors"
            style={{ opacity: i <= currentStep ? 1 : 0.3 }}
          >
            {i < currentStep ? (
              <Check className="h-4 w-4 text-success shrink-0" />
            ) : i === currentStep ? (
              <Loader2 className="h-4 w-4 text-accent animate-spin shrink-0" />
            ) : (
              <div className="h-4 w-4 rounded-full border border-border shrink-0" />
            )}
            <span className="text-sm text-foreground">{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
