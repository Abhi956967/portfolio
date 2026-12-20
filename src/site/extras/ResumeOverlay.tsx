'use client'

import { useSite } from '@/site/layout/SiteContext'
import { DownloadPdf } from '@/site/resume/DownloadPdf'
import { ResumeDoc } from '@/site/resume/ResumeDoc'

import { Modal } from './Modal'

/** Resume preview from the header's Resume button: the page itself, Download PDF and Close. */
export function ResumeOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { name, resume, resumePdf } = useSite()
  return (
    <Modal open={open} onClose={onClose} label="Resume preview" className="w-[min(640px,calc(100%-32px))]">
      <div className="flex max-h-[inherit] flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-line px-[22px] py-4">
          <strong>Resume preview</strong>
          <span className="flex flex-wrap justify-end gap-1">
            <DownloadPdf href={resumePdf} />
            <button
              type="button"
              onClick={onClose}
              className="min-h-10 cursor-pointer rounded-full border border-line px-4 whitespace-nowrap"
            >
              Close
            </button>
          </span>
        </div>
        {/* Focusable, so keyboard users can scroll the resume with the arrow keys. */}
        <div tabIndex={0} role="region" aria-label="Resume" className="min-h-0 overflow-y-auto">
          <ResumeDoc name={name} resume={resume} className="m-[22px]" />
        </div>
      </div>
    </Modal>
  )
}
