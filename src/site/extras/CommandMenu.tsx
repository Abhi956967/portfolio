'use client'

import { useRouter } from 'next/navigation'
import { type KeyboardEvent, useEffect, useRef, useState } from 'react'

import { useSite } from '@/site/layout/SiteContext'
import { toggleTheme } from '@/site/theme'

import type { Extra } from './Extras'
import { type MenuEntry, searchMenu } from './menu-index'
import { Modal } from './Modal'

/**
 * Quick menu (Ctrl K): type to filter, arrows to move, Enter to go. Reaches every Home section and
 * page, each project and piece of writing, and the resume, WhatsApp and theme actions.
 */
export function CommandMenu({
  open,
  onClose,
  onOpen,
}: {
  open: boolean
  onClose: () => void
  onOpen: (extra: Extra) => void
}) {
  return (
    <Modal open={open} onClose={onClose} label="Quick menu" className="w-[min(560px,calc(100%-32px))]">
      {/* Mounted only while open, so every opening starts with an empty search. */}
      {open && <MenuBody onClose={onClose} onOpen={onOpen} />}
    </Modal>
  )
}

function MenuBody({ onClose, onOpen }: { onClose: () => void; onOpen: (extra: Extra) => void }) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const listRef = useRef<HTMLUListElement>(null)
  const shown = searchMenu(useSite().menu, query)
  const current = Math.min(selected, shown.length - 1)

  useEffect(() => {
    listRef.current?.children[current]?.scrollIntoView({ block: 'nearest' })
  }, [current])

  const pick = (entry: MenuEntry) => {
    const { do: action } = entry
    if ('href' in action) {
      onClose()
      router.push(action.href)
    } else if ('open' in action) {
      onOpen(action.open)
    } else {
      onClose()
      toggleTheme()
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (step && shown.length) {
      e.preventDefault()
      setSelected((current + step + shown.length) % shown.length)
    } else if (e.key === 'Enter' && shown[current]) {
      // Without this, the same Enter would press the first button of a window it opens (the resume's Close).
      e.preventDefault()
      pick(shown[current])
    }
  }

  return (
    <>
      <input
        type="text"
        autoFocus
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setSelected(0)
        }}
        onKeyDown={onKeyDown}
        placeholder="Where do you want to go?"
        aria-label="Search the site"
        role="combobox"
        aria-expanded="true"
        aria-controls="menu-list"
        aria-activedescendant={shown.length ? `menu-${current}` : undefined}
        className="h-[60px] w-full border-b border-line bg-transparent px-[22px] text-[17px] text-text outline-0 placeholder:text-muted"
      />
      <ul
        ref={listRef}
        id="menu-list"
        role="listbox"
        aria-label="Places"
        className="my-4 max-h-[340px] overflow-auto p-2"
      >
        {shown.map((entry, i) => (
          <li
            key={`${entry.kind}-${entry.label}`}
            id={`menu-${i}`}
            role="option"
            aria-selected={i === current}
            onClick={() => pick(entry)}
            onMouseMove={() => setSelected(i)}
            className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-[10px] px-3.5 text-[15px] aria-selected:bg-accent/14"
          >
            <span className="truncate">{entry.label}</span>
            <span className="shrink-0 font-mono text-[11px] text-muted">{entry.kind}</span>
          </li>
        ))}
        {!shown.length && (
          <li className="px-3.5 py-3 text-note text-muted">Nothing matches. Try another word.</li>
        )}
      </ul>
    </>
  )
}
