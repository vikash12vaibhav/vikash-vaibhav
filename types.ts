export enum AppSection {
  IDEA_LAB = 'IDEA_LAB',
  GRAVEYARD = 'GRAVEYARD',
  TALENT_POOL = 'TALENT_POOL',
  INVESTOR_HUB = 'INVESTOR_HUB',
  SECURITY_FORTRESS = 'SECURITY_FORTRESS'
}

export interface UserIdea {
  title: string;
  description: string;
  industry: string;
}

export interface AnalysisResult {
  markdown: string;
  timestamp: number;
}

export interface StartupFailureCase {
  name: string;
  industry: string;
  reason: string;
  pivotSuggestion: string;
}

export interface TalentProfile {
  role: string;
  skills: string[];
  description: string;
}

export interface HackerProfile {
  specialty: string;
  description: string;
  certification: string;
}
