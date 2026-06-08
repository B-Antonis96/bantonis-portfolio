'use client';

import { useState } from 'react';

///////////////////////////////
//// CODE COPY BUTTON TYPES ///
///////////////////////////////

// Type CodeCopyButtonProps: Lets a code block copy its visible source from the DOM.
type CodeCopyButtonProps = {
  targetId: string;
  label: string;
  copiedLabel: string;
};

////////////////////////////
//// CODE COPY COMPONENT ///
////////////////////////////

// Component CodeCopyButton: Copies rendered code text without shipping the full source as a prop.
export default function CodeCopyButton({
  targetId,
  label,
  copiedLabel,
}: CodeCopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    const codeElement = document.getElementById(targetId);
    const code = codeElement?.textContent;

    if (!code) {
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      className="code-example-copy-button"
      onClick={copyCode}
      aria-label={label}
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
