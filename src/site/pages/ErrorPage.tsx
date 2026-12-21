'use client'

import { Button, ButtonLink } from '@/site/ui/Button'
import { PageHero } from '@/site/ui/PageHero'

/** Shown inside the site's header and footer when a page fails while loading; built like the 404 page. */
export function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div className="min-h-[65vh]">
      <title>Something went wrong · Abhishek Maurya</title>
      <PageHero
        crumb="Error"
        title="Something went wrong"
        lede="This page did not load. Try again, or start from Home. If it keeps happening, the site has a problem I will fix."
      >
        <div className="flex flex-wrap items-center gap-3 pt-3">
          <Button onClick={retry}>Try again</Button>
          <ButtonLink href="/" variant="ghost">
            Go home
          </ButtonLink>
        </div>
      </PageHero>
    </div>
  )
}
