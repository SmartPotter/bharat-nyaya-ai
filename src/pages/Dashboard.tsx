import { Link } from "react-router-dom";
import { FileSearch, Clock, BookmarkCheck, Scale, MapPin, Timer, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/StatCard";
import { recentSearches, savedBriefs, quickStats } from "@/data/dummyData";

export default function Dashboard() {
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Welcome back. Begin a new case research or continue a saved brief.
          </p>
        </div>
        <Button asChild size="lg" className="gap-2 shrink-0">
          <Link to="/case-input">
            <FileSearch className="h-4 w-4" />
            New Case Research
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Cases Analyzed" value={quickStats.casesAnalyzed} icon={Scale} />
        <StatCard label="Jurisdictions Covered" value={quickStats.jurisdictionsCovered} icon={MapPin} />
        <StatCard label="Avg. Research Time" value={quickStats.avgResearchTime} icon={Timer} />
        <StatCard label="Accuracy Rate" value={`${quickStats.accuracyRate}%`} icon={Target} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Searches */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              Recent Searches
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {recentSearches.map((s) => (
              <Link
                key={s.id}
                to="/results"
                className="flex items-start justify-between gap-3 py-2.5 px-3 rounded-md hover:bg-muted/50 transition-colors group"
              >
                <div className="min-w-0">
                  <p className="text-sm text-foreground font-medium truncate group-hover:text-primary transition-colors">
                    {s.query}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.timestamp}</p>
                </div>
                <Badge variant="secondary" className="shrink-0 text-[10px]">
                  {s.resultsCount} results
                </Badge>
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Saved Briefs */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <BookmarkCheck className="h-4 w-4 text-muted-foreground" />
              Saved Research Briefs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {savedBriefs.map((b) => (
              <Link
                key={b.id}
                to="/results"
                className="block py-2.5 px-3 rounded-md hover:bg-muted/50 transition-colors group"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm text-foreground font-medium group-hover:text-primary transition-colors truncate">
                    {b.title}
                  </p>
                  <Badge
                    variant="outline"
                    className={
                      b.status === "completed"
                        ? "bg-success/10 text-success border-success/20 text-[10px] shrink-0"
                        : "bg-accent/10 text-accent border-accent/20 text-[10px] shrink-0"
                    }
                  >
                    {b.status === "completed" ? "Completed" : "In Progress"}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {b.jurisdiction} · {b.category} · {b.date}
                </p>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
