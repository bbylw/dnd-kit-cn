import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
  code: string;
  filename?: string;
  badge?: string;
  compact?: boolean;
}

const TOKEN_REGEX =
  /(\/\/[^\n]*)|(`(?:[^`\\]|\\.)*`|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|\b(import|from|export|default|function|return|const|let|new|true|false|null|undefined|if|else|async|await|type|interface|extends)\b|(\b\d+(?:\.\d+)?\b)|(\.[A-Za-z_]\w*)|(\b[A-Z][A-Za-z0-9_]*\b)|([A-Za-z_$][\w$]*(?=\())|([{}()[\];,.:=<>+\-*/!?&|]+)/g;

function highlight(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  TOKEN_REGEX.lastIndex = 0;

  while ((match = TOKEN_REGEX.exec(code)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(code.slice(lastIndex, match.index));
    }

    let className = "tok-punct";
    if (match[1]) className = "tok-comment";
    else if (match[2]) className = "tok-string";
    else if (match[3]) className = "tok-keyword";
    else if (match[4]) className = "tok-number";
    else if (match[5]) className = "tok-property";
    else if (match[6]) className = "tok-component";
    else if (match[7]) className = "tok-fn";

    nodes.push(
      <span key={`${match.index}-${match[0].length}`} className={className}>
        {match[0]}
      </span>,
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }

  return nodes;
}

export function CodeBlock({ code, filename = "example.tsx", badge, compact = false }: CodeBlockProps) {
  const source = code.trim();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(source);
      } else {
        const area = document.createElement("textarea");
        area.value = source;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={`code-block${compact ? " is-compact" : ""}`}>
      <div className="code-block-bar">
        <div className="code-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="code-filename">{filename}</span>
        {badge ? <span className="code-badge">{badge}</span> : null}
        <button
          type="button"
          className={`copy-button${copied ? " is-copied" : ""}`}
          onClick={handleCopy}
          aria-label={copied ? "已复制代码" : "复制代码"}
        >
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span>{copied ? "已复制" : "复制"}</span>
        </button>
        <span className="sr-only" role="status">
          {copied ? "代码已复制到剪贴板" : ""}
        </span>
      </div>
      <pre className="code-scroll" tabIndex={0} aria-label={`${filename} 代码示例`}>
        <code>{highlight(source)}</code>
      </pre>
    </div>
  );
}
