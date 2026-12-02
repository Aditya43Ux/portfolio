"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Copies the email address to the clipboard, with a short confirmation. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
        } catch {
          // Clipboard unavailable (e.g. insecure context): the mailto link still works.
        }
      }}
      className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm transition-colors duration-300 hover:border-bone"
    >
      {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
      <span>{copied ? "Copied" : "Copy email"}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
}
