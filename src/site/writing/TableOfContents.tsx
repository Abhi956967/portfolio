'use client'

import { useEffect, useState } from 'react'

type Heading = { id: string; text: string }

// A heading counts as current once its top passes this line below the header.
const CURRENT_LINE = 120

/** "On this page": a sticky list beside the article on laptops, a row of pills above it on smaller screens. */
export function TableOfContents({ headings }: { headings: Heading[] }) {
  const current = useCurrentHeading(headings)
  return (
    <aside aria-label="On this page" className="flex flex-col gap-2.5 lg:sticky lg:top-[110px] lg:self-start">
      <p className="caps text-muted">On this page</p>
      <nav className="flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap lg:gap-0 lg:border-l lg:border-line">
        {headings.map(({ id, text }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={id === current ? 'true' : undefined}
            className="text-[14px] text-muted transition-colors duration-300 hover:text-text aria-[current=true]:text-text max-lg:rounded-full max-lg:border max-lg:border-line max-lg:px-3.5 max-lg:py-2 lg:-ml-px lg:border-l lg:border-transparent lg:py-2 lg:pl-4 lg:hover:border-accent lg:aria-[current=true]:border-accent"
          >
            {text}
          </a>
        ))}
      </nav>
    </aside>
  )
}

function useCurrentHeading(headings: Heading[]): string | undefined {
  const [current, setCurrent] = useState<string>()
  useEffect(() => {
    const onScroll = () => {
      // The last heading whose top has passed the line.
      let found: string | undefined
      for (const { id } of headings) {
        const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
        if (top <= CURRENT_LINE) found = id
      }
      setCurrent(found)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [headings])
  return current
}
