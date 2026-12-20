import { notFound } from 'next/navigation'

/**
 * Any address no other route matches. The site and Studio have separate root layouts, so there is no
 * app-wide 404; this sends unknown addresses to the site's not-found page, with header and footer.
 */
export default function Missing() {
  notFound()
}
