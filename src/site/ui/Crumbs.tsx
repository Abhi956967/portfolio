import Link from 'next/link'

type Crumb = { label: string; href?: string }

/** The small "Home / All projects" trail above a page title. The last crumb is the current page. */
export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="caps flex flex-wrap items-center gap-3 text-muted">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className="py-3 text-accent-2 hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
