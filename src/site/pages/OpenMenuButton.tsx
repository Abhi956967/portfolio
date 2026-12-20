'use client'

import { useOpenExtra } from '@/site/extras/Extras'
import { SearchIcon } from '@/site/ui/icons'

/** "Search the site" opens the quick menu. */
export function OpenMenuButton() {
  const openExtra = useOpenExtra()
  return (
    <button
      type="button"
      onClick={() => openExtra('menu')}
      className="caps inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-accent-2 hover:underline"
    >
      <SearchIcon />
      Search the site
      <kbd className="rounded border border-line px-1.5 font-mono text-[11px] text-muted max-lg:hidden">
        Ctrl K
      </kbd>
    </button>
  )
}
