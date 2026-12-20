/**
 * Fixed site details and links shared by the header, the phone menu and the footer.
 * Phase 3 moves the status and the contact links into Studio settings.
 */
export type NavLink = { label: string; href: string }

export const site = {
  name: 'Abhishek Maurya',
  role: 'AI/ML · Forward Deployed Engineer',
  summary: 'AI/ML Engineer and Forward Deployed Engineer, based in India.',
  domain: 'abhishekmaurya.dev',
  status: 'Open to work',
  resumeHref: '/resume',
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
