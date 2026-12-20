import { cn } from '@/lib/cn'

/** Download PDF, or a disabled "PDF coming soon" until the resume PDF is uploaded in Studio. */
export function DownloadPdf({ href, className }: { href: string | null; className?: string }) {
  const style = cn(
    'inline-flex min-h-10 items-center rounded-full bg-btn px-4 whitespace-nowrap text-on-accent',
    !href && 'cursor-not-allowed opacity-60',
    className,
  )
  return href ? (
    <a href={href} download className={style}>
      Download PDF
    </a>
  ) : (
    <button type="button" disabled className={style}>
      PDF coming soon
    </button>
  )
}
