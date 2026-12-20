import { PageHero } from '@/site/ui/PageHero'

import { DownloadPdf } from './DownloadPdf'
import { ResumeDoc } from './ResumeDoc'

/** /resume: the resume as a page, with Download PDF. Shares the page with the header's preview. */
export function ResumePage() {
  return (
    <>
      <PageHero crumb="Resume" title="Resume" lede="Experience, skills and education on one page.">
        <DownloadPdf className="mt-1" />
      </PageHero>
      <div className="wrap pt-8">
        <ResumeDoc className="mx-auto max-w-[760px] border border-line" />
      </div>
    </>
  )
}
