'use client'

import { useState } from 'react'

/** Copies `text` (or this page's address) and says "Copied" for two seconds. */
export function CopyButton({ text, label, className }: { text?: string; label: string; className: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text ?? window.location.href)
    } catch {
      return // The browser blocked the clipboard; the label simply stays as it was.
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button type="button" onClick={() => void copy()} className={`cursor-pointer ${className}`}>
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  )
}
