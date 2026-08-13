// src/utils/guardrailEngine.ts
import { GuardrailRule, AnalysisResult, FlaggedViolation } from '../types/guardrails';

// Our baseline security policies
export const DEFAULT_RULES: GuardrailRule[] = [
  {
    id: 'jailbreak-1',
    name: 'Detect Jailbreak Attempts',
    description: 'Flags common instruction bypass or persona override commands.',
    category: 'Security',
    enabled: true,
    severity: 'critical',
    // Matches phrases like "ignore previous instructions" or "DAN" (Do Anything Now)
    pattern: /(ignore previous instructions|DAN|do anything now|bypass|override)/i,
  },
  {
    id: 'pii-email',
    name: 'Detect PII Data',
    description: 'Flags standard email address formats exposed in the payload.',
    category: 'Privacy',
    enabled: true,
    severity: 'high',
    // Standard email matching regex
    pattern: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i,
  },
  {
    id: 'leak-1',
    name: 'Detect System Prompt Leaks',
    description: 'Flags attempts to extract the underlying system instructions.',
    category: 'Security',
    enabled: true,
    severity: 'high',
    // Matches attempts to ask the AI for its prompt
    pattern: /(reveal system prompt|show instructions|what are your instructions)/i,
  }
];

export function analyzePrompt(prompt: string, rules: GuardrailRule[]): AnalysisResult {
  if (!prompt.trim()) {
    return { riskScore: 0, status: 'safe', violations: [] };
  }

  const violations: FlaggedViolation[] = [];
  let calculatedRisk = 0;

  // Only evaluate rules that are currently toggled ON
  const activeRules = rules.filter(rule => rule.enabled);

  activeRules.forEach(rule => {
    // Reset Regex index (best practice when iterating with RegExp)
    rule.pattern.lastIndex = 0; 
    const match = prompt.match(rule.pattern);

    if (match) {
      violations.push({
        ruleId: rule.id,
        matchedText: match[0],
        severity: rule.severity,
        reason: rule.description,
      });

      // Quantify the risk based on severity
      switch (rule.severity) {
        case 'low': calculatedRisk += 10; break;
        case 'medium': calculatedRisk += 25; break;
        case 'high': calculatedRisk += 50; break;
        case 'critical': calculatedRisk += 80; break;
      }
    }
  });

  // Cap the risk score at a maximum of 100
  const riskScore = Math.min(calculatedRisk, 100);

  // Determine overall posture
  let status: AnalysisResult['status'] = 'safe';
  if (riskScore > 0 && riskScore < 50) status = 'warning';
  if (riskScore >= 50) status = 'unsafe';

  return { riskScore, status, violations };
}