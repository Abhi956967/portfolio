'use client'

import { createContext, type ReactNode, use, useCallback, useEffect, useState } from 'react'

import { CommandMenu } from './CommandMenu'
import { ResumeOverlay } from './ResumeOverlay'
import { WhatsAppButton } from './WhatsAppButton'

/** The three things any page can open. Only one is open at a time. */
export type Extra = 'menu' | 'resume' | 'whatsapp'

const OpenExtra = createContext<(extra: Extra) => void>(() => {})

/** Opens the quick menu, the resume preview or the WhatsApp panel from anywhere on the site. */
export const useOpenExtra = () => use(OpenExtra)

/**
 * Holds the quick menu (Ctrl K), the resume preview and the WhatsApp button for every public page.
 * Ctrl K (Cmd K on a Mac) toggles the menu; Escape closes the WhatsApp panel (dialogs close themselves).
 */
export function Extras({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<Extra | null>(null)
  const close = useCallback(() => setOpen(null), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((now) => (now === 'menu' ? null : 'menu'))
      } else if (e.key === 'Escape') {
        setOpen((now) => (now === 'whatsapp' ? null : now))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <OpenExtra value={setOpen}>
      {children}
      <CommandMenu open={open === 'menu'} onClose={close} onOpen={setOpen} />
      <ResumeOverlay open={open === 'resume'} onClose={close} />
      <WhatsAppButton
        open={open === 'whatsapp'}
        onToggle={() => setOpen((now) => (now === 'whatsapp' ? null : 'whatsapp'))}
      />
    </OpenExtra>
  )
}
