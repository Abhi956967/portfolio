import type { ComponentProps } from 'react'

const BUTTON =
  'min-h-11 min-w-11 cursor-pointer rounded-full border border-line bg-surface px-3.5 text-[14px] transition-colors duration-300 enabled:hover:border-accent disabled:cursor-default disabled:opacity-40 aria-[current=page]:border-accent-2 aria-[current=page]:bg-accent-2 aria-[current=page]:text-on-accent'

function PageButton(props: ComponentProps<'button'>) {
  return <button type="button" className={BUTTON} {...props} />
}

/** Previous, page numbers and Next. Shown only when there is more than one page. */
export function Pager({
  page,
  pageCount,
  onGo,
}: {
  page: number
  pageCount: number
  onGo: (page: number) => void
}) {
  if (pageCount < 2) return null
  const numbers = Array.from({ length: pageCount }, (_, i) => i + 1)
  return (
    <nav aria-label="Pages" className="mt-2 flex flex-wrap justify-center gap-2 pt-[18px]">
      <PageButton disabled={page === 1} onClick={() => onGo(page - 1)} aria-label="Previous page">
        ← Previous
      </PageButton>
      {numbers.map((n) => (
        <PageButton
          key={n}
          onClick={() => onGo(n)}
          aria-label={`Page ${n}`}
          aria-current={n === page ? 'page' : undefined}
        >
          {n}
        </PageButton>
      ))}
      <PageButton disabled={page === pageCount} onClick={() => onGo(page + 1)} aria-label="Next page">
        Next →
      </PageButton>
    </nav>
  )
}
