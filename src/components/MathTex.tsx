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
        className={`max-w-full overflow-x-auto overflow-y-hidden py-1 ${className}`}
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

function renderInlineMathOnly(str: string, keyPrefix: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const mathRegex = /(\$[^$\n]+?\$)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;
  while ((m = mathRegex.exec(str)) !== null) {
    if (m.index > last) {
      out.push(<React.Fragment key={`${keyPrefix}-t-${idx++}`}>{str.slice(last, m.index)}</React.Fragment>);
    }
    out.push(<MathTex key={`${keyPrefix}-m-${idx++}`} math={m[0].slice(1, -1).trim()} />);
    last = mathRegex.lastIndex;
  }
  if (last < str.length) {
    out.push(<React.Fragment key={`${keyPrefix}-t-${idx++}`}>{str.slice(last)}</React.Fragment>);
  }
  return out;
}

/**
 * Parses prose containing $$display math$$, $inline math$, **bold** (including nested $math$), and *italic*.
 */
export const MathText: React.FC<MathTextProps> = React.memo(({ text, className = '' }) => {
  const tokens = useMemo(() => {
    const result: { type: 'text' | 'bold' | 'italic' | 'inline' | 'display'; value: string }[] = [];
    const regex = /(\$\$[\s\S]+?\$\$|\*\*[^*]+?\*\*|\$[^$\n]+?\$|\*[^*\n]+?\*)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        result.push({ type: 'text', value: text.slice(lastIndex, match.index) });
      }
      const token = match[0];
      if (token.startsWith('$$') && token.endsWith('$$')) {
        result.push({ type: 'display', value: token.slice(2, -2).trim() });
      } else if (token.startsWith('**') && token.endsWith('**')) {
        result.push({ type: 'bold', value: token.slice(2, -2) });
      } else if (token.startsWith('$') && token.endsWith('$')) {
        result.push({ type: 'inline', value: token.slice(1, -1).trim() });
      } else if (token.startsWith('*') && token.endsWith('*')) {
        result.push({ type: 'italic', value: token.slice(1, -1) });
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
              {renderInlineMathOnly(tok.value, `b${i}`)}
            </strong>
          );
        }
        if (tok.type === 'italic') {
          return (
            <em key={i} className="italic">
              {renderInlineMathOnly(tok.value, `i${i}`)}
            </em>
          );
        }
        return <React.Fragment key={i}>{tok.value}</React.Fragment>;
      })}
    </span>
  );
});

MathText.displayName = 'MathText';
