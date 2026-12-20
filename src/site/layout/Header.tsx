'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  type MouseEvent,
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { cn } from '@/lib/cn'
import { useOpenExtra } from '@/site/extras/Extras'
import { mainLinks, site } from '@/site/site-config'
import { toggleTheme } from '@/site/theme'
import { ButtonLink } from '@/site/ui/Button'
import { DownloadIcon, MenuIcon } from '@/site/ui/icons'
import { Monogram } from '@/site/ui/Monogram'
import { ThemeToggle } from '@/site/ui/ThemeToggle'

import { useSite } from './SiteContext'

const SHRINK_AFTER = 12 // px scrolled before the bar turns solid and shrinks
const HIDE_AFTER = 480 // px scrolled before scrolling down hides the bar
const JITTER = 4 // px of scroll ignored when deciding the direction

/**
 * Site header (docs/design.md, "Shared pieces"): glass bar with a gold top line that turns solid on
 * scroll, hides while scrolling down and comes back on any scroll up or keyboard focus. Laptop shows
 * the link capsule; phone and tablet get a menu button that opens a sheet.
 */
export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const progressRef = useRef<HTMLElement>(null)
  const { scrolled, hidden, show } = useHeaderScroll(progressRef, menuOpen)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  useCloseMenuOnEscapeAndLaptop(menuOpen, closeMenu)
  const openResume = useOpenResume()
  const { status } = useSite()

  return (
    <header
      onFocus={show}
      className={cn(
        'gold-edge sticky top-0 z-30 border-b backdrop-blur-[16px] backdrop-saturate-[1.4] transition-[background-color,border-color,box-shadow,translate] duration-350 ease-calm [--edge:2px]',
        scrolled ? 'border-line-gold bg-bg/86 shadow-bar' : 'border-transparent bg-bg/55',
        hidden && '-translate-y-full',
      )}
    >
      <div
        className={cn(
          'wrap flex items-center gap-2 transition-[height] duration-350 ease-calm sm:gap-3',
          scrolled ? 'h-[58px]' : 'h-[60px] lg:h-[68px]',
        )}
      >
        <Brand />
        <LinkCapsule pathname={pathname} />
        {status && (
          <span className="hidden h-[30px] items-center gap-2 rounded-full border border-line px-3 text-[12px] whitespace-nowrap text-muted xl:inline-flex">
            <i className="size-[7px] animate-live rounded-full bg-live" />
            {status}
          </span>
        )}
        <ThemeToggle />
        <ButtonLink
          variant="small"
          href={site.resumeHref}
          onClick={openResume}
          className="max-sm:w-9 max-sm:justify-center max-sm:gap-0 max-sm:px-0 max-sm:text-[0px]"
        >
          <DownloadIcon />
          Resume
        </ButtonLink>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="phone-menu"
          aria-label={menuOpen ? 'Close the menu' : 'Open the menu'}
          className="grid h-9 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-text lg:hidden"
        >
          <MenuIcon />
        </button>
      </div>
      <PhoneMenu open={menuOpen} onClose={closeMenu} />
      <i
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-accent to-accent-2"
        style={{ transform: 'scaleX(var(--progress, 0))' }}
      />
    </header>
  )
}

function Brand() {
  const { name, role } = useSite()
  return (
    <Link href="/" className="group mr-auto flex items-center gap-3 whitespace-nowrap">
      <Monogram />
      <span className="flex flex-col leading-[1.15]">
        <span className="font-serif text-[16px] tracking-[-0.005em] sm:text-[19px]">{name}</span>
        <span className="caps mt-0.5 hidden text-[10.5px] tracking-[0.12em] text-muted min-[901px]:block">
          {role}
        </span>
      </span>
    </Link>
  )
}

/** Laptop links in a glass capsule. A soft marker slides under the hovered link and rests on the current one. */
function LinkCapsule({ pathname }: { pathname: string }) {
  const currentHref = useCurrentHref(pathname)
  const [hoveredHref, setHoveredHref] = useState<string | null>(null)
  const markerRef = useRef<HTMLSpanElement>(null)
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>())

  useLayoutEffect(() => {
    const place = () => placeMarker(markerRef.current, linkRefs.current.get(hoveredHref ?? currentHref ?? ''))
    place()
    void document.fonts.ready.then(place) // link widths change once the fonts load
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [hoveredHref, currentHref])

  return (
    <nav
      aria-label="Main"
      onMouseLeave={() => setHoveredHref(null)}
      className="relative mx-auto hidden items-center gap-0.5 rounded-full border border-line-gold bg-surface/60 p-1 lg:flex"
    >
      <span
        ref={markerRef}
        aria-hidden="true"
        className="absolute inset-y-1 left-0 w-0 rounded-full bg-surface opacity-0 shadow-marker transition-[transform,width,opacity] duration-350 ease-calm after:absolute after:inset-x-[30%] after:-bottom-px after:h-0.5 after:rounded-sm after:bg-accent"
      />
      {mainLinks.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          ref={(el) => {
            if (el) linkRefs.current.set(href, el)
            return () => {
              linkRefs.current.delete(href)
            }
          }}
          onMouseEnter={() => setHoveredHref(href)}
          onFocus={() => setHoveredHref(href)}
          aria-current={href === currentHref ? 'page' : undefined}
          className="relative z-10 rounded-full px-[11px] py-[7px] text-[13px] text-muted transition-colors duration-250 hover:text-text aria-[current=page]:text-text min-[1101px]:px-3.5 min-[1101px]:text-nav"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}

function placeMarker(marker: HTMLElement | null, link: HTMLElement | undefined) {
  if (!marker) return
  marker.style.opacity = link ? '1' : '0'
  if (!link) return
  marker.style.width = `${link.offsetWidth}px`
  marker.style.transform = `translateX(${link.offsetLeft}px)`
}

function PhoneMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const openExtra = useOpenExtra()
  const openResume = useOpenResume()
  const links = [...mainLinks, { label: 'Resume', href: site.resumeHref }]
  return (
    <div
      id="phone-menu"
      hidden={!open}
      className="absolute inset-x-0 top-full animate-rise border-b border-line bg-bg px-pad pt-2 pb-5 shadow-sheet lg:hidden"
    >
      <nav aria-label="Menu" className="flex flex-col">
        {links.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            onClick={(e) => {
              onClose()
              if (href === site.resumeHref) openResume(e)
            }}
            className="flex min-h-14 items-center border-b border-line font-serif text-2xl"
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex gap-2.5 pt-4">
        <button
          type="button"
          onClick={() => {
            onClose()
            openExtra('menu')
          }}
          className="min-h-[46px] flex-1 cursor-pointer rounded-full border border-line bg-surface text-sm"
        >
          Quick menu
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="min-h-[46px] flex-1 cursor-pointer rounded-full border border-line bg-surface text-sm"
        >
          Light / dark
        </button>
      </div>
    </div>
  )
}

/**
 * A plain click on a Resume link opens the preview; a click with Ctrl, Cmd or Shift (new tab or window)
 * still goes to /resume, and so does the link before the page's scripts load.
 */
function useOpenResume() {
  const openExtra = useOpenExtra()
  return (e: MouseEvent) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    openExtra('resume')
  }
}

/** Solid-on-scroll, hide-on-scroll-down and the reading progress line. */
function useHeaderScroll(progressRef: RefObject<HTMLElement | null>, keepVisible: boolean) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const room = document.documentElement.scrollHeight - window.innerHeight
      progressRef.current?.style.setProperty('--progress', String(y / Math.max(1, room)))
      setScrolled(y > SHRINK_AFTER)
      if (keepVisible || y < HIDE_AFTER || y < lastY - JITTER) setHidden(false)
      else if (y > lastY + JITTER) setHidden(true)
      lastY = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [progressRef, keepVisible])

  return { scrolled, hidden, show: () => setHidden(false) }
}

/** Escape closes the phone menu, and so does widening the window to laptop size. */
function useCloseMenuOnEscapeAndLaptop(open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return
    const laptop = matchMedia('(min-width: 1024px)')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const onWiden = () => laptop.matches && close()
    window.addEventListener('keydown', onKey)
    laptop.addEventListener('change', onWiden)
    return () => {
      window.removeEventListener('keydown', onKey)
      laptop.removeEventListener('change', onWiden)
    }
  }, [open, close])
}

/**
 * The link to mark as current. On Home it follows the section in the middle of the screen; on other
 * pages it is the link whose page contains this one (a case study marks "All projects").
 */
function useCurrentHref(pathname: string): string | undefined {
  const onHome = pathname === '/'
  const section = useSectionInView(onHome)
  if (onHome) return section && `/#${section}`
  return mainLinks.find(({ href }) => !href.includes('#') && pathname.startsWith(href))?.href
}

function useSectionInView(active: boolean): string | undefined {
  const [id, setId] = useState<string>()
  useEffect(() => {
    if (!active) return
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setId(entry.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    const sections = [...document.querySelectorAll('main section[id]')]
    for (const section of sections) spy.observe(section)

    // The last section is too close to the footer to reach the middle band, so pick it at the page end.
    const atEnd = () => {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) setId(sections.at(-1)?.id)
    }
    window.addEventListener('scroll', atEnd, { passive: true })
    return () => {
      spy.disconnect()
      window.removeEventListener('scroll', atEnd)
    }
  }, [active])
  return id
}
