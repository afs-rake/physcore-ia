import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTexProps {
  math: string;
  display?: boolean;
  className?: string;
}

export const MathTex: React.FC<MathTexProps> = React.memo(({ math, display = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return math;
    }
  }, [math, display]);

  if (display) {
    return (
      <div
        className={`overflow-x-auto overflow-y-hidden py-1 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

MathTex.displayName = 'MathTex';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Parses prose containing $$display math$$, $inline math$, and **bold** spans.
 */
export const MathText: React.FC<MathTextProps> = React.memo(({ text, className = '' }) => {
  const tokens = useMemo(() => {
    const result: { type: 'text' | 'bold' | 'inline' | 'display'; value: string }[] = [];
    const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        result.push({ type: 'text', value: text.slice(lastIndex, match.index) });
      }
      const token = match[0];
      if (token.startsWith('$$') && token.endsWith('$$')) {
        result.push({ type: 'display', value: token.slice(2, -2).trim() });
      } else if (token.startsWith('$') && token.endsWith('$')) {
        result.push({ type: 'inline', value: token.slice(1, -1).trim() });
      } else if (token.startsWith('**') && token.endsWith('**')) {
        result.push({ type: 'bold', value: token.slice(2, -2) });
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      result.push({ type: 'text', value: text.slice(lastIndex) });
    }
    return result;
  }, [text]);

  return (
    <span className={className}>
      {tokens.map((tok, i) => {
        if (tok.type === 'display') {
          return <MathTex key={i} math={tok.value} display />;
        }
        if (tok.type === 'inline') {
          return <MathTex key={i} math={tok.value} />;
        }
        if (tok.type === 'bold') {
          return (
            <strong key={i} className="font-semibold text-slate-900 dark:text-white">
              {tok.value}
            </strong>
          );
        }
        return <React.Fragment key={i}>{tok.value}</React.Fragment>;
      })}
    </span>
  );
});

MathText.displayName = 'MathText';
