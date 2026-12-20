import type { SiteInfo } from '@/site/data/get-site-info'
import { PageHero } from '@/site/ui/PageHero'

import { DownloadPdf } from './DownloadPdf'
import { ResumeDoc } from './ResumeDoc'

/** /resume: the resume as a page, with Download PDF. Shares the page with the header's preview. */
export function ResumePage({ info }: { info: SiteInfo }) {
  return (
    <>
      <PageHero crumb="Resume" title="Resume" lede="Experience, skills and education on one page.">
        <DownloadPdf href={info.resumePdf} className="mt-1" />
      </PageHero>
      <div className="wrap pt-8">
        <ResumeDoc
          name={info.name}
          resume={info.resume}
          className="mx-auto max-w-[760px] border border-line"
        />
      </div>
    </>
  )
}
