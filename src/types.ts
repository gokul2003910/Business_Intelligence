/**
 * Shared Type Definitions for the AI Local Business Intelligence Assistant
 */

export interface CompetitorInsight {
  name: string;
  website: string;
  apparentStrengths: string[];
  apparentWeaknesses: string[];
}

export interface ActionPlanItem {
  id: string;
  action: string;
  priority: 'High' | 'Medium' | 'Low';
  rationale: string;
  expectedImpact: string;
  timeframe: string; // e.g., "Immediate", "Short-term (1-3 months)", etc.
}

export interface ReviewTheme {
  theme: string;
  percentage: number;
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface BusinessAnalysisReport {
  businessName: string;
  websiteUrl: string;
  niche: string;
  summary: string;
  keyFindings: string[];
  competitorInsights: CompetitorInsight[];
  reviewAudit: {
    totalReviewsAnalyzed: number;
    ratingTrend: string; // e.g., "Improving" or "Declining"
    sentimentDistribution: { positive: number; neutral: number; negative: number }; // percentages
    coreThemes: ReviewTheme[];
  };
  recommendations: string[];
  prioritizedActionPlan: ActionPlanItem[];
}
