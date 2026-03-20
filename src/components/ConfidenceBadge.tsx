import { cn } from "@/lib/utils";

interface ConfidenceBadgeProps {
  score: number;
  size?: "sm" | "md";
}

export function ConfidenceBadge({ score, size = "sm" }: ConfidenceBadgeProps) {
  const colorClass =
    score >= 90
      ? "bg-success/15 text-success border-success/25"
      : score >= 75
        ? "bg-accent/15 text-accent border-accent/30"
        : "bg-muted text-muted-foreground border-border";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-semibold tabular-nums",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        colorClass
      )}
    >
      {score}%
    </span>
  );
}
