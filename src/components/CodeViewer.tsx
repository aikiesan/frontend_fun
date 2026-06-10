import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeViewerProps {
  code: string;
  language?: string;
  explanation?: string;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ code, language = 'tsx', explanation }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="flex flex-col rounded-xl overflow-hidden border border-slate-800 bg-slate-900 shadow-xl text-slate-200">
      {/* Code Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-950 border-b border-slate-800 text-xs text-slate-400 font-mono">
        <span>{language.toUpperCase()}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-900 hover:bg-slate-850 hover:text-emerald-400 active:scale-95 transition-all cursor-pointer border border-slate-800"
          title="Copy Code"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400 animate-scale-in" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Area */}
      <div className="p-4 overflow-x-auto max-h-[300px]">
        <pre className="font-mono text-sm leading-relaxed whitespace-pre select-all text-emerald-400">
          <code>{code}</code>
        </pre>
      </div>

      {/* Optional Explanation HUD */}
      {explanation && (
        <div className="px-4 py-3 bg-slate-950/60 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
          <strong className="text-slate-300">UX Insight: </strong>
          {explanation}
        </div>
      )}
    </div>
  );
};
