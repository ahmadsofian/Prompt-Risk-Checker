// utils/exportAudit.ts
import { AnalysisResult } from '../types/guardrails';

export function exportAuditLog(prompt: string, analysis: AnalysisResult) {
  // Construct the compliance artifact payload
  const payload = {
    exportTimestamp: new Date().toISOString(),
    environment: "Desktop Edition",
    promptTested: prompt,
    riskPosture: analysis.riskScore,
    status: analysis.status,
    activeViolations: analysis.violations,
  };

  // Convert the JavaScript object into a JSON string
  const jsonString = JSON.stringify(payload, null, 2);
  
  // Create a Blob (Binary Large Object) representing the data
  const blob = new Blob([jsonString], { type: 'application/json' });
  
  // Generate a temporary invisible URL for the browser to download
  const url = URL.createObjectURL(blob);
  
  // Create an invisible <a> tag, click it programmatically, then clean it up
  const a = document.createElement('a');
  a.href = url;
  a.download = `security-audit-${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  
  URL.revokeObjectURL(url);
}