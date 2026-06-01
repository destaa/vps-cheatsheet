import { useState, useCallback } from 'react';

export default function CodeBlock({ text, isOutput = false }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }, [text]);

  return (
    <div className={`code-wrap${isOutput ? ' output-block' : ''}`}>
      <pre>
        <code>{text}</code>
      </pre>
      {!isOutput && (
        <button
          className={`copy-btn${copied ? ' copied' : ''}`}
          onClick={handleCopy}
          aria-label="Copy code"
        >
          {copied ? 'copied!' : 'copy'}
        </button>
      )}
    </div>
  );
}
