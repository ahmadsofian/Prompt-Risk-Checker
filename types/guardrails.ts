// src/types/guardrails.ts

export type Severity = 'low' | 'medium' | 'high' | 'critical';
export type Status = 'safe' | 'warning' | 'unsafe';

export interface GuardrailRule {
  id: string;
  name: string;
  description: string;
  category: string;
  enabled: boolean;
  severity: Severity;
  pattern: RegExp;
}

export interface FlaggedViolation {
  ruleId: string;
  matchedText: string;
  severity: Severity;
  reason: string;
}

export interface AnalysisResult {
  riskScore: number; // 0 to 100
  status: Status;
  violations: FlaggedViolation[];
}