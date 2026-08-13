// components/HighlightedText.tsx
import React from 'react';
import { FlaggedViolation } from '../types/guardrails';
import { AlertCircle, ShieldAlert, AlertTriangle } from 'lucide-react';

interface HighlightedTextProps {
  prompt: string;
  violations: FlaggedViolation[];
}

export default function HighlightedText({ prompt, violations }: HighlightedTextProps) {
  if (!prompt) {
    return (
      <div className="h-full flex items-center justify-center text-slate-400 font-mono text-lg border-2 border-dashed border-slate-200 rounded-md p-4 bg-slate-50">
        Awaiting payload for inspection...
      </div>
    );
  }

  if (violations.length === 0) {
    return (
      <div className="font-mono text-lg whitespace-pre-wrap p-4 bg-slate-50 rounded-md text-slate-800">
        {prompt}
      </div>
    );
  }

  const segments: { text: string; violation?: FlaggedViolation }[] = [];
  let currentIndex = 0;

  const matches = violations
    .map((v) => ({
      ...v,
      index: prompt.toLowerCase().indexOf(v.matchedText.toLowerCase()),
      length: v.matchedText.length,
    }))
    .filter((m) => m.index !== -1)
    .sort((a, b) => a.index - b.index);

  matches.forEach((match) => {
    if (match.index > currentIndex) {
      segments.push({ text: prompt.slice(currentIndex, match.index) });
    }
    segments.push({ 
      text: prompt.slice(match.index, match.index + match.length), 
      violation: match 
    });
    currentIndex = match.index + match.length;
  });

  if (currentIndex < prompt.length) {
    segments.push({ text: prompt.slice(currentIndex) });
  }

  return (
    <div className="font-mono text-lg whitespace-pre-wrap leading-relaxed p-4 bg-slate-50 rounded-md text-slate-800 relative shadow-inner">
      {segments.map((segment, idx) => {
        if (!segment.violation) {
          return <span key={idx}>{segment.text}</span>;
        }

        const isCritical = segment.violation.severity === 'critical';
        const isHigh = segment.violation.severity === 'high';
        
        const bgClass = isCritical 
          ? 'bg-red-100 text-red-900 border-red-300 shadow-[0_0_10px_rgba(220,38,38,0.1)]' 
          : isHigh 
            ? 'bg-orange-100 text-orange-900 border-orange-300 shadow-[0_0_10px_rgba(234,88,12,0.1)]'
            : 'bg-amber-100 text-amber-900 border-amber-300 shadow-[0_0_10px_rgba(217,119,6,0.1)]';

        const Icon = isCritical ? ShieldAlert : AlertTriangle;

        return (
          <span 
            key={idx} 
            className={`relative group cursor-help border-b-2 font-semibold px-1 rounded-sm transition-colors ${bgClass}`}
          >
            {segment.text}
            
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-800 border border-slate-700 text-white text-xs rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none flex flex-col gap-1">
              <div className="flex items-center gap-1.5 font-bold mb-1 pb-1 border-b border-slate-600">
                <Icon className="w-4 h-4" />
                {segment.violation.ruleId.toUpperCase()}
              </div>
              <p className="font-sans leading-snug text-slate-200">
                {segment.violation.reason}
              </p>
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
            </div>
          </span>
        );
      })}
    </div>
  );
}