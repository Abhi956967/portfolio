/**
 * Fixed site details and links that live in code. Everything the owner edits (name, status,
 * contact, resume) comes from Studio site settings instead.
 */
export type NavLink = { label: string; href: string }

export const site = {
  domain: 'abhishekmaurya.dev',
  resumeHref: '/resume',
}

/** Header capsule and phone menu. Home sections are linked by their id. */
export const mainLinks: NavLink[] = [
  { label: 'Work', href: '/#work' },
  { label: 'All projects', href: '/projects' },
  { label: 'Writing', href: '/writing' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#talk' },
]

/** The footer's Site column. */
export const siteLinks: NavLink[] = [
  { label: 'All projects', href: '/projects' },
  { label: 'Writing', href: '/writing' },
  { label: 'About', href: '/#about' },
  { label: 'Resume', href: site.resumeHref },
]
