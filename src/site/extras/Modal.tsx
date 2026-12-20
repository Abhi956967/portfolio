'use client'

import { type ReactNode, useEffect, useRef } from 'react'

import { cn } from '@/lib/cn'

/**
 * A centred window over a dimmed page, built on <dialog>: the browser keeps focus inside it,
 * closes it on Escape and gives focus back afterwards. A click on the dimmed page closes it too.
 */
export function Modal({
  open,
  onClose,
  label,
  className,
  children,
}: {
  open: boolean
  onClose: () => void
  label: string
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog?.open) dialog?.showModal()
    if (!open && dialog?.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      // The close event comes late; when this window was closed to open another one, it must not close that too.
      onClose={() => open && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn(
        'mx-auto mt-[12vh] max-h-[calc(88vh-16px)] max-w-none animate-rise overflow-hidden rounded-[18px] border border-accent bg-surface p-0 text-text shadow-dialog backdrop:bg-scrim backdrop:backdrop-blur-[6px]',
        className,
      )}
    >
      {children}
    </dialog>
  )
}
