import Link from 'next/link'

import type { SiteInfo } from '@/site/data/get-site-info'
import { type NavLink, site, siteLinks } from '@/site/site-config'
import { Monogram } from '@/site/ui/Monogram'

/** Brand on the left, two link columns on the right, copyright row below. No Studio link (owner decision). */
export function Footer({ info }: { info: SiteInfo }) {
  const columns: { title: string; links: NavLink[] }[] = [
    { title: 'Site', links: siteLinks },
    {
      title: 'Connect',
      links: [
        { label: 'GitHub', href: info.links.gitHub },
        { label: 'LinkedIn', href: info.links.linkedIn },
        { label: 'Email', href: info.links.email },
        { label: 'WhatsApp', href: info.links.whatsApp },
      ],
    },
  ]
  return (
    <footer className="mt-10 border-t border-line bg-surface">
      <div className="wrap grid grid-cols-2 items-start gap-x-16 gap-y-4 pt-8 pb-6 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
        <div className="col-span-full flex flex-col gap-1.5 min-[901px]:col-span-1">
          <Link href="/" className="group flex h-[34px] items-center gap-3 self-start">
            <Monogram />
            <span className="caps max-[900px]:hidden">{info.name}</span>
          </Link>
          <p className="max-w-[340px] pt-0.5 text-note leading-[1.6] text-muted">{info.summary}</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex flex-col items-start">
            {/* h2: on pages with only a title (404, error) an h3 here would skip a level. */}
            <h2 className="caps flex h-[34px] items-center text-[11px] font-medium text-accent">
              {column.title}
            </h2>
            {column.links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="py-[3px] text-note leading-[1.6] text-muted transition-[color,padding] duration-300 ease-calm hover:pl-1.5 hover:text-accent-2"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div
        data-footer-end
        className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-3.5 font-mono text-[12px] text-muted"
      >
        <span className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <span>
            © {new Date().getFullYear()} {info.name}
          </span>
          <span>{site.domain}</span>
        </span>
        <a href="#top" className="py-1 hover:text-accent-2">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
