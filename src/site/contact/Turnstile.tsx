'use client'

import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'

/** The parts of Cloudflare's widget script we use (https://developers.cloudflare.com/turnstile/). */
type TurnstileApi = {
  render: (box: HTMLElement, options: Record<string, unknown>) => string
  remove: (widgetId: string) => void
}
declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

type Props = {
  siteKey: string
  /** A fresh token, or null when it expired or failed. Must be a stable function. */
  onToken: (token: string | null) => void
  /** The check could not run at all (script blocked or Cloudflare down). Must be a stable function. */
  onError: () => void
  className?: string
}

/**
 * Cloudflare Turnstile, the form's spam check. The script loads only when this mounts (when the
 * email form opens). It stays invisible unless Cloudflare needs the visitor to click.
 * Remount it (change its `key`) to get a new token: each token works once.
 */
export function Turnstile({ siteKey, onToken, onError, className }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(() => typeof window !== 'undefined' && Boolean(window.turnstile))

  useEffect(() => {
    if (!loaded || !box.current || !window.turnstile) return
    const widgetId = window.turnstile.render(box.current, {
      sitekey: siteKey,
      appearance: 'interaction-only',
      size: 'flexible',
      callback: onToken,
      'expired-callback': () => onToken(null),
      'error-callback': () => {
        onToken(null)
        onError()
      },
    })
    return () => window.turnstile?.remove(widgetId)
  }, [loaded, siteKey, onToken, onError])

  return (
    <>
      <Script src={SCRIPT} onReady={() => setLoaded(true)} onError={onError} />
      <div ref={box} className={className} />
    </>
  )
}
