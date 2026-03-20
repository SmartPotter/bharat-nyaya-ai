import { useState } from "react";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const languages = ["English", "हिन्दी", "मराठी", "தமிழ்", "తెలుగు"];

export function LanguageToggle() {
  const [current, setCurrent] = useState(0);

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setCurrent((prev) => (prev + 1) % languages.length)}
      className="text-xs gap-1.5 text-muted-foreground hover:text-foreground"
      aria-label={`Current language: ${languages[current]}. Click to change.`}
    >
      <Globe className="h-3.5 w-3.5" />
      {languages[current]}
    </Button>
  );
}
