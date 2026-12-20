/**
 * Fixed site details and links shared by the header, the phone menu and the footer.
 * Phase 3 moves the status and the contact links into Studio settings.
 */
export type NavLink = { label: string; href: string }

export const site = {
  name: 'Abhishek Maurya',
  role: 'AI/ML · Forward Deployed Engineer',
  summary: 'AI/ML Engineer and Forward Deployed Engineer, based in India.',
  /** The site's search and share description (Home and pages without their own). */
  description: 'Voice agents, RAG, automation and evals, built and run in production.',
  domain: 'abhishekmaurya.dev',
  status: 'Open to work',
  resumeHref: '/resume',
  /** The resume PDF from Studio; until it is uploaded, Download PDF says "coming soon". */
  resumePdf: null as string | null,
}

/** WhatsApp button. The number comes from Studio in phase 3; until then the button opens only the panel. */
export const whatsApp = {
  number: null as string | null,
  message: `Hi Abhishek! I saw your portfolio and would like to talk. (via ${site.domain})`,
}

/** A wa.me link that opens WhatsApp with the message ready, or null while there is no number. */
export function whatsAppLink(): string | null {
  return whatsApp.number && `https://wa.me/${whatsApp.number}?text=${encodeURIComponent(whatsApp.message)}`
}

/** Contact addresses, shared by the footer and the Contact section. Real ones come from Studio in phase 3. */
export const contact = {
  whatsApp: '#',
  email: '#',
  linkedIn: '#',
  gitHub: '#',
}

/** Header capsule and phone menu. Home sections are linked by their id. */
export const mainLinks: NavLink[] = [
  { label: 'Work', href: '/#work' },
  { label: 'All projects', href: '/projects' },
  { label: 'Writing', href: '/writing' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#talk' },
]

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: 'Site',
    links: [
      { label: 'All projects', href: '/projects' },
      { label: 'Writing', href: '/writing' },
      { label: 'About', href: '/#about' },
      { label: 'Resume', href: site.resumeHref },
    ],
  },
  {
    // Real addresses come from Studio settings in phase 3.
    title: 'Connect',
    links: [
      { label: 'GitHub', href: contact.gitHub },
      { label: 'LinkedIn', href: contact.linkedIn },
      { label: 'Email', href: contact.email },
      { label: 'WhatsApp', href: contact.whatsApp },
    ],
  },
]
