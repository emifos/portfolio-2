"use client";

import { useState } from "react";

export default function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="cursor-pointer bg-accent text-background rounded-lg px-4 py-2 text-sm font-medium transition hover:-translate-y-1 hover:brightness-110 "
    >
      {copied ? "Link copied!" : "Copy link"}
    </button>
  );
}
