export interface Precedent {
  id: string;
  caseName: string;
  court: string;
  year: number;
  relevanceScore: number;
  citation: string;
  summary: string;
  ratioPrinciples: string[];
  statutes: string[];
}

export interface ResearchBrief {
  id: string;
  title: string;
  date: string;
  jurisdiction: string;
  category: string;
  status: "completed" | "in-progress";
}

export interface RecentSearch {
  id: string;
  query: string;
  timestamp: string;
  resultsCount: number;
}

export const recentSearches: RecentSearch[] = [
  { id: "1", query: "Breach of contract — supply of goods under Sale of Goods Act", timestamp: "2025-03-18 14:23", resultsCount: 47 },
  { id: "2", query: "Arbitration clause enforceability in commercial agreements", timestamp: "2025-03-17 11:05", resultsCount: 32 },
  { id: "3", query: "Specific performance in immovable property disputes", timestamp: "2025-03-16 09:45", resultsCount: 28 },
  { id: "4", query: "Limitation period for recovery of commercial debt", timestamp: "2025-03-15 16:30", resultsCount: 53 },
  { id: "5", query: "Interim injunction standards in IP infringement cases", timestamp: "2025-03-14 10:12", resultsCount: 19 },
];

export const savedBriefs: ResearchBrief[] = [
  { id: "1", title: "Supply Chain Dispute — Tata Steel vs. Jindal Enterprises", date: "2025-03-17", jurisdiction: "Bombay High Court", category: "Commercial Contract", status: "completed" },
  { id: "2", title: "IP Licensing Agreement Breach — Infosys vs. TechCorp", date: "2025-03-16", jurisdiction: "Delhi High Court", category: "Intellectual Property", status: "completed" },
  { id: "3", title: "Maritime Cargo Damage Claim — Shipping Corp vs. Lloyd's", date: "2025-03-15", jurisdiction: "Madras High Court", category: "Maritime Law", status: "in-progress" },
];

export const samplePrecedents: Precedent[] = [
  {
    id: "1",
    caseName: "Indian Oil Corporation Ltd. v. Amritsar Gas Service",
    court: "Supreme Court of India",
    year: 1991,
    relevanceScore: 96,
    citation: "(1991) 1 SCC 533",
    summary: "The Supreme Court held that in commercial contracts, the doctrine of fundamental breach cannot override an exclusion clause freely agreed upon by parties of equal bargaining power. The court emphasized the sanctity of commercial agreements between sophisticated parties.",
    ratioPrinciples: [
      "Exclusion clauses in commercial contracts between parties of equal bargaining power are generally enforceable.",
      "The doctrine of fundamental breach does not automatically override clear contractual terms.",
      "Courts should respect the autonomy of parties in commercial transactions.",
    ],
    statutes: ["Indian Contract Act, 1872 — Section 28", "Sale of Goods Act, 1930 — Section 62"],
  },
  {
    id: "2",
    caseName: "Satyam Computer Services Ltd. v. Upaid Systems Ltd.",
    court: "Delhi High Court",
    year: 2008,
    relevanceScore: 91,
    citation: "2008 SCC OnLine Del 1724",
    summary: "The Delhi High Court addressed the enforceability of arbitration agreements in technology licensing disputes. The court found that the arbitration clause was valid and applicable despite the plaintiff's objections regarding the scope of the agreement.",
    ratioPrinciples: [
      "Arbitration clauses in technology agreements should be interpreted broadly.",
      "Anti-suit injunctions may be granted where arbitration is the agreed dispute resolution mechanism.",
      "Party autonomy in choosing arbitration as the dispute mechanism must be respected.",
    ],
    statutes: ["Arbitration and Conciliation Act, 1996 — Section 8", "Information Technology Act, 2000 — Section 1"],
  },
  {
    id: "3",
    caseName: "ONGC Ltd. v. SAW Pipes Ltd.",
    court: "Supreme Court of India",
    year: 2003,
    relevanceScore: 88,
    citation: "(2003) 5 SCC 705",
    summary: "This landmark decision clarified the scope of 'public policy' as grounds for setting aside an arbitral award under Section 34 of the Arbitration Act. The court expanded the definition to include patent illegality, providing Indian courts broader review powers.",
    ratioPrinciples: [
      "An arbitral award can be set aside if it is patently illegal.",
      "Public policy includes fundamental policy of Indian law, interests of India, justice or morality.",
      "Patent illegality appearing on the face of the award is a valid ground for challenge.",
    ],
    statutes: ["Arbitration and Conciliation Act, 1996 — Section 34", "Indian Contract Act, 1872 — Section 23"],
  },
  {
    id: "4",
    caseName: "Reliance Industries Ltd. v. Union of India",
    court: "Bombay High Court",
    year: 2014,
    relevanceScore: 84,
    citation: "2014 SCC OnLine Bom 1088",
    summary: "The Bombay High Court examined the scope of government regulatory powers over commercial pricing in the petroleum sector, holding that contractual terms regarding pricing mechanisms must be honored unless explicitly overridden by statute.",
    ratioPrinciples: [
      "Government regulatory powers do not automatically override contractual pricing terms.",
      "Commercial agreements with government entities are subject to the same contractual principles.",
      "Legitimate expectations arising from contractual terms deserve protection.",
    ],
    statutes: ["Petroleum and Natural Gas Regulatory Board Act, 2006 — Section 11", "Indian Contract Act, 1872 — Section 56"],
  },
  {
    id: "5",
    caseName: "Bharat Aluminium Co. v. Kaiser Aluminium Technical Services",
    court: "Supreme Court of India",
    year: 2012,
    relevanceScore: 79,
    citation: "(2012) 9 SCC 552",
    summary: "A Constitution Bench overruled Bhatia International and held that Part I of the Arbitration Act does not apply to foreign-seated arbitrations, establishing clear territorial limits on Indian court jurisdiction.",
    ratioPrinciples: [
      "Part I of the Arbitration Act applies only to arbitrations seated in India.",
      "The seat of arbitration determines the curial law governing the arbitral proceedings.",
      "Indian courts have limited supervisory jurisdiction over foreign-seated arbitrations.",
    ],
    statutes: ["Arbitration and Conciliation Act, 1996 — Section 2(2)", "Arbitration and Conciliation Act, 1996 — Section 9"],
  },
];

export const jurisdictions = [
  "Supreme Court of India",
  "Allahabad High Court",
  "Bombay High Court",
  "Calcutta High Court",
  "Delhi High Court",
  "Gujarat High Court",
  "Karnataka High Court",
  "Kerala High Court",
  "Madras High Court",
  "Punjab & Haryana High Court",
  "Rajasthan High Court",
  "Telangana High Court",
];

export const disputeCategories = [
  "Commercial Contract Disputes",
  "Arbitration & Conciliation",
  "Intellectual Property",
  "Maritime & Shipping",
  "Banking & Finance",
  "Corporate Insolvency",
  "Partnership Disputes",
  "Construction & Infrastructure",
  "Insurance Claims",
  "International Trade",
];

export const quickStats = {
  casesAnalyzed: 14_892,
  jurisdictionsCovered: 24,
  avgResearchTime: "4.2 min",
  accuracyRate: 94.7,
};
