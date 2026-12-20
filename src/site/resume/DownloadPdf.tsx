import { cn } from '@/lib/cn'
import { site } from '@/site/site-config'

/** Download PDF, or a disabled "PDF coming soon" until the resume PDF is uploaded in Studio. */
export function DownloadPdf({ className }: { className?: string }) {
  const style = cn(
    'inline-flex min-h-10 items-center rounded-full bg-btn px-4 whitespace-nowrap text-on-accent',
    !site.resumePdf && 'cursor-not-allowed opacity-60',
    className,
  )
  return site.resumePdf ? (
    <a href={site.resumePdf} download className={style}>
      Download PDF
    </a>
  ) : (
    <button type="button" disabled className={style}>
      PDF coming soon
    </button>
  )
}
