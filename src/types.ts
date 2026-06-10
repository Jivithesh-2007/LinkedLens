export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AnalysisHistoryItem {
  id: string;
  userId: string;
  inputType: 'url' | 'pdf';
  inputValue: string;
  scanDate: string;
  result: AnalysisResult;
}

export interface Strength {
  title: string;
  description: string;
}

export interface SkillGap {
  skill: string;
  priority: 'high' | 'medium' | 'low';
  reason: string;
  resources: string[];
}

export interface CareerPath {
  title: string;
  match_percent: number;
  avg_salary_inr: string;
  description: string;
  required_steps: string[];
  companies_hiring: string[];
}

export interface KeywordOptimization {
  missing_keywords: string[];
  overused_words: string[];
  ats_score: number;
  ats_tips: string[];
}

export interface NetworkAnalysis {
  estimated_reach: string;
  recommendation_score: number;
  networking_tips: string[];
}

export interface SalaryEstimate {
  current_market_min_inr: string;
  current_market_max_inr: string;
  potential_after_upskill_inr: string;
  top_paying_skills: string[];
}

export interface Rewrite {
  original: string;
  suggested: string;
  reason?: string;
}

export interface CompetitorComparison {
  your_level: string;
  typical_profile_at_your_level: string;
  gap_summary: string;
  percentile: number;
}

export interface Improvement {
  section: string;
  issue: string;
  suggestion: string;
  impact: 'high' | 'medium' | 'low';
}

export interface ScoreBreakdown {
  headline: number;
  about_section: number;
  experience: number;
  skills: number;
  education: number;
  certifications: number;
  network_signals: number;
  completeness: number;
}

export interface AnalysisResult {
  overall_score: number;
  score_breakdown: ScoreBreakdown;
  profile_grade: 'A+' | 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D';
  summary: string;
  strengths: Strength[];
  skill_gaps: SkillGap[];
  career_paths: CareerPath[];
  keyword_optimization: KeywordOptimization;
  network_analysis: NetworkAnalysis;
  salary_estimate: SalaryEstimate;
  headline_rewrite: Rewrite;
  about_rewrite: Rewrite;
  competitor_comparison: CompetitorComparison;
  improvements: Improvement[];
  quick_wins: string[];
  linkedin_seo_tips: string[];
}
