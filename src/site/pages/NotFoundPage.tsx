import { ButtonLink } from '@/site/ui/Button'
import { PageHero } from '@/site/ui/PageHero'

import { OpenMenuButton } from './OpenMenuButton'

/** The 404 page: what happened, and three ways on. Tall enough that the footer stays at the bottom. */
export function NotFoundPage() {
  return (
    <div className="min-h-[65vh]">
      {/* Next reads metadata only from an app-wide not-found file, which this app cannot have (two root layouts). */}
      <title>Page not found · Abhishek Maurya</title>
      <PageHero
        crumb="Not found"
        title="This page is not here"
        lede="The link may be old or mistyped. Start from Home, look through the projects, or search the site."
      >
        <div className="flex flex-wrap items-center gap-3 pt-3">
          <ButtonLink href="/">Go home</ButtonLink>
          <ButtonLink href="/projects" variant="ghost">
            View projects
          </ButtonLink>
          <OpenMenuButton />
        </div>
      </PageHero>
    </div>
  )
}
