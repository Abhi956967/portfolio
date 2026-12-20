'use client'

import { type RefObject, useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/cn'
import { useSite } from '@/site/layout/SiteContext'
import { CloseIcon, WhatsAppLogo } from '@/site/ui/icons'

const TIPS = ['Chat with me on WhatsApp.', 'Hiring, or have a project in mind?', 'Click to open WhatsApp.']
const TYPE_MS = 28 // per letter
const HOLD_MS = 1800 // a full tip stays this long

/**
 * Round WhatsApp button, bottom right, with a typed tip on hover. On a phone with a number set it
 * opens WhatsApp straight away; otherwise it opens a panel with the QR code and the message.
 * It moves up while the footer's last line is on screen, so it never covers it.
 */
export function WhatsAppButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const [hovered, setHovered] = useState(false)
  const lifted = useFooterEndInView()
  const fab = useRef<HTMLButtonElement>(null)
  useFocusBackOnClose(open, fab)
  const tip = useTypedTips(hovered && !open)
  const { whatsAppLink: link } = useSite()

  const onClick = () => {
    if (link && matchMedia('(pointer: coarse)').matches) window.open(link, '_blank', 'noopener')
    else onToggle()
  }

  return (
    <div
      className={cn(
        'fixed right-5 z-50 flex flex-col items-end gap-3.5 transition-[bottom] duration-300 ease-calm',
        lifted ? 'bottom-24 sm:bottom-16' : 'bottom-5',
      )}
    >
      {open && <Panel link={link} onClose={onToggle} />}
      {/* The tip keeps its place while hidden, so the panel sits where the mock-up puts it. */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none max-w-[260px] origin-bottom-right rounded-[16px_16px_4px_16px] border border-line bg-surface px-4 py-3 text-[14px] leading-[1.45] shadow-float transition-[opacity,translate,scale] duration-400 ease-calm',
          !tip && 'translate-y-2 scale-96 opacity-0',
        )}
      >
        {tip}
        <span className="ml-0.5 inline-block h-[1em] w-px animate-blink bg-accent-2 align-[-2px]" />
      </div>
      <button
        ref={fab}
        type="button"
        onClick={onClick}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-expanded={open}
        aria-controls="wa-panel"
        aria-label="Chat on WhatsApp"
        className="relative grid size-14 cursor-pointer place-items-center rounded-full bg-wa text-paper shadow-float transition-transform duration-400 ease-calm hover:scale-108 hover:-rotate-6 focus-visible:scale-108 focus-visible:-rotate-6"
      >
        <span className="absolute inset-0 animate-ring-slow rounded-full border border-wa opacity-35" />
        <WhatsAppLogo size={34} />
      </button>
    </div>
  )
}

/** The panel sits before the button in the page, so focus moves into it on open (keyboard users reach it). */
function Panel({ link, onClose }: { link: string | null; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => close.current?.focus(), [])
  return (
    <div
      id="wa-panel"
      role="dialog"
      aria-labelledby="wa-title"
      className="flex max-h-[min(640px,calc(100vh-120px))] w-[min(360px,calc(100vw-32px))] origin-bottom-right animate-rise flex-col overflow-hidden rounded-[20px] border border-line bg-surface shadow-float"
    >
      <div className="flex items-center gap-3 border-b border-line p-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-wa text-paper">
          <WhatsAppLogo />
        </span>
        <span className="flex min-w-0 flex-1 flex-col text-[14px] leading-[1.55]">
          <strong id="wa-title">Chat on WhatsApp</strong>
          <span className="text-[12px] text-muted">Message me directly</span>
        </span>
        <button
          ref={close}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid size-11 cursor-pointer place-items-center rounded-full text-muted hover:text-accent-2"
        >
          <CloseIcon />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-5 text-[14px] leading-[1.45]">
        <p className="mb-1 text-[16px] font-semibold">Continue on your phone</p>
        <p className="text-[12px] text-muted">
          Scan with your phone camera. WhatsApp opens with this message ready, and you press send.
        </p>
        {/* The real QR code is drawn once the number is set. */}
        <div
          role="img"
          aria-label="QR code placeholder"
          className="mx-auto my-1.5 grid aspect-square w-[180px] place-items-center rounded-lg bg-paper text-[13px] text-paper-ink"
        >
          QR code
        </div>
        <p className="rounded-xl bg-text/8 px-3.5 py-3 text-[13px]">{useSite().whatsAppMessage}</p>
        <GoButton link={link} />
        <p className="text-[12px] text-muted">I read every message myself and usually reply within a day.</p>
      </div>
    </div>
  )
}

/** Open WhatsApp Web, or the same button disabled while there is no number yet. */
function GoButton({ link }: { link: string | null }) {
  const style =
    'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-wa bg-wa px-4 font-semibold text-wa-ink'
  const content = (
    <>
      <WhatsAppLogo size={18} />
      Open WhatsApp Web instead
    </>
  )
  return link ? (
    <a href={link} target="_blank" rel="noopener noreferrer" className={style}>
      {content}
    </a>
  ) : (
    <button
      type="button"
      disabled
      title="WhatsApp number coming soon"
      className={cn(style, 'cursor-not-allowed opacity-60')}
    >
      {content}
    </button>
  )
}

/** Types the tips one letter at a time, holds each, then moves to the next; one still tip for calm motion. */
function useTypedTips(active: boolean): string {
  const [text, setText] = useState('')
  useEffect(() => {
    if (!active) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const timer = setTimeout(() => setText(TIPS[0]), 0)
      return () => clearTimeout(timer)
    }
    let tip = 0
    let letters = 0
    let timer: ReturnType<typeof setTimeout>
    const step = () => {
      const full = TIPS[tip]
      letters += 1
      setText(full.slice(0, letters))
      if (letters < full.length) {
        timer = setTimeout(step, TYPE_MS)
        return
      }
      timer = setTimeout(() => {
        tip = (tip + 1) % TIPS.length
        letters = 0
        step()
      }, HOLD_MS)
    }
    timer = setTimeout(step, 0)
    return () => {
      clearTimeout(timer)
      setText('')
    }
  }, [active])
  return active ? text : ''
}

/** When the panel closes and focus was inside it (now lost to the page), focus goes back to the button. */
function useFocusBackOnClose(open: boolean, button: RefObject<HTMLButtonElement | null>) {
  const wasOpen = useRef(open)
  useEffect(() => {
    if (wasOpen.current && !open && document.activeElement === document.body) button.current?.focus()
    wasOpen.current = open
  }, [open, button])
}

/** True while the footer's last line is on screen. */
function useFooterEndInView(): boolean {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const end = document.querySelector('[data-footer-end]')
    if (!end) return
    const watch = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    watch.observe(end)
    return () => watch.disconnect()
  }, [])
  return inView
}
