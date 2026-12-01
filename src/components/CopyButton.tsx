"use client";

import { useCopied } from "./useCopied";

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, copy] = useCopied();
  return (
    <button type="button" className={className} onClick={() => copy(text)} aria-live="polite">
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
