"use client";

import { useState, useCallback } from "react";

interface CodeBlockProps {
  code: string;
  language: string;
  filename?: string;
  showLineNumbers?: boolean;
}

export default function CodeBlock({
  code,
  language,
  filename,
  showLineNumbers = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [code]);

  const lines = code.split("\n");

  return (
    <div className="code-block group relative my-6 overflow-hidden rounded-xl border border-slate-700 bg-surface-darker">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-slate-700 bg-surface-dark px-4 py-2.5">
        <div className="flex items-center gap-3">
          {/* Traffic light dots */}
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          {filename && (
            <span className="text-xs font-medium text-slate-400">
              {filename}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded bg-slate-700/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {language}
          </span>
          <button
            onClick={handleCopy}
            className="rounded-md px-2.5 py-1 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-primary-500"
            aria-label={copied ? "Copied to clipboard" : "Copy code to clipboard"}
          >
            {copied ? (
              <span className="flex items-center gap-1">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Copied
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Code area */}
      <div className="overflow-x-auto p-4">
        <pre className="text-sm leading-relaxed">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="table-row">
                {showLineNumbers && (
                  <span
                    className="table-cell select-none pr-4 text-right text-xs text-slate-600"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                )}
                <span className="table-cell text-slate-300">
                  {highlightSyntax(line, language)}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

/**
 * Lightweight syntax highlighting (no external dependency).
 * Handles comments, strings, keywords for common languages.
 */
function highlightSyntax(line: string, language: string): React.ReactNode {
  if (language === "html" || language === "xml") {
    return highlightHTML(line);
  }
  if (language === "nginx" || language === "conf") {
    return highlightNginx(line);
  }
  return highlightGeneric(line);
}

function highlightHTML(line: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let remaining = line;
  let key = 0;

  while (remaining.length > 0) {
    // Comments
    const commentMatch = remaining.match(/^(<!--.*?-->)/);
    if (commentMatch) {
      parts.push(<span key={key++} className="text-slate-500 italic">{commentMatch[1]}</span>);
      remaining = remaining.slice(commentMatch[1].length);
      continue;
    }

    // Tags
    const tagMatch = remaining.match(/^(<\/?[\w-]+)/);
    if (tagMatch) {
      parts.push(<span key={key++} className="text-secondary-400">{tagMatch[1]}</span>);
      remaining = remaining.slice(tagMatch[1].length);
      continue;
    }

    // Closing bracket
    const bracketMatch = remaining.match(/^(\/?>)/);
    if (bracketMatch) {
      parts.push(<span key={key++} className="text-secondary-400">{bracketMatch[1]}</span>);
      remaining = remaining.slice(bracketMatch[1].length);
      continue;
    }

    // Attributes
    const attrMatch = remaining.match(/^(\s+)([\w-]+)(=)(".*?")/);
    if (attrMatch) {
      parts.push(<span key={key++}>{attrMatch[1]}</span>);
      parts.push(<span key={key++} className="text-warning-400">{attrMatch[2]}</span>);
      parts.push(<span key={key++} className="text-slate-400">{attrMatch[3]}</span>);
      parts.push(<span key={key++} className="text-accent-400">{attrMatch[4]}</span>);
      remaining = remaining.slice(attrMatch[0].length);
      continue;
    }

    // Default: single character
    parts.push(remaining[0]);
    remaining = remaining.slice(1);
  }

  return <>{parts}</>;
}

function highlightNginx(line: string): React.ReactNode {
  const trimmed = line.trimStart();

  // Comments
  if (trimmed.startsWith("#")) {
    return <span className="text-slate-500 italic">{line}</span>;
  }

  const parts: React.ReactNode[] = [];
  let key = 0;

  // Nginx keywords
  const keywords = /\b(server|location|map|if|proxy_pass|try_files|break|set|return|rewrite|listen|server_name|root|index)\b/g;

  const segments = line.split(keywords);
  const matches = line.match(keywords) || [];

  let matchIdx = 0;
  for (let i = 0; i < segments.length; i++) {
    // Process non-keyword segment for strings/variables
    const seg = segments[i];
    const processed = seg.replace(
      /(\$[\w]+)|(".*?")|(\d+)/g,
      (match, variable, str, num) => {
        if (variable) return `<VAR>${variable}</VAR>`;
        if (str) return `<STR>${str}</STR>`;
        if (num) return `<NUM>${num}</NUM>`;
        return match;
      }
    );

    // Split by our markers and render
    const subParts = processed.split(/(<VAR>.*?<\/VAR>|<STR>.*?<\/STR>|<NUM>.*?<\/NUM>)/);
    for (const sub of subParts) {
      const varMatch = sub.match(/<VAR>(.*?)<\/VAR>/);
      const strMatch = sub.match(/<STR>(.*?)<\/STR>/);
      const numMatch = sub.match(/<NUM>(.*?)<\/NUM>/);

      if (varMatch) {
        parts.push(<span key={key++} className="text-secondary-400">{varMatch[1]}</span>);
      } else if (strMatch) {
        parts.push(<span key={key++} className="text-accent-400">{strMatch[1]}</span>);
      } else if (numMatch) {
        parts.push(<span key={key++} className="text-warning-400">{numMatch[1]}</span>);
      } else {
        parts.push(<span key={key++}>{sub}</span>);
      }
    }

    // Add keyword if exists
    if (matchIdx < matches.length) {
      parts.push(<span key={key++} className="text-primary-400 font-semibold">{matches[matchIdx]}</span>);
      matchIdx++;
    }
  }

  return <>{parts}</>;
}

function highlightGeneric(line: string): React.ReactNode {
  const trimmed = line.trimStart();

  // Comments (// or #)
  if (trimmed.startsWith("//") || trimmed.startsWith("#")) {
    return <span className="text-slate-500 italic">{line}</span>;
  }

  return <span>{line}</span>;
}
