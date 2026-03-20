import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileSearch, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { jurisdictions, disputeCategories } from "@/data/dummyData";

export default function CaseInput() {
  const navigate = useNavigate();
  const [facts, setFacts] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/results", { state: { loading: true } });
  };

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-heading font-bold text-foreground">New Case Research</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Provide the case details below to generate a comprehensive research brief.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Case Details</CardTitle>
          <CardDescription>All fields help improve research accuracy. Case facts are required.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Case Facts */}
            <div className="space-y-2">
              <Label htmlFor="facts">Case Facts *</Label>
              <Textarea
                id="facts"
                value={facts}
                onChange={(e) => setFacts(e.target.value)}
                placeholder="Describe the material facts of the case, parties involved, nature of the dispute, relief sought, and any relevant chronology…"
                className="min-h-[180px] resize-y"
                required
              />
            </div>

            {/* Jurisdiction & Category */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="jurisdiction">Jurisdiction</Label>
                <Select value={jurisdiction} onValueChange={setJurisdiction}>
                  <SelectTrigger id="jurisdiction">
                    <SelectValue placeholder="Select High Court" />
                  </SelectTrigger>
                  <SelectContent>
                    {jurisdictions.map((j) => (
                      <SelectItem key={j} value={j}>{j}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Dispute Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {disputeCategories.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <Label>Supporting Documents (Optional)</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/30 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  Drag & drop PDF files here, or click to browse
                </p>
                <p className="text-xs text-muted-foreground/60 mt-1">PDF up to 25MB</p>
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-end pt-2">
              <Button type="submit" size="lg" className="gap-2" disabled={!facts.trim()}>
                <FileSearch className="h-4 w-4" />
                Generate Research Brief
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
