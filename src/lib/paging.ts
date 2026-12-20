/** One page of a list, counted from 1, plus what a pager needs to show. */
export function pageOf<T>(items: T[], page: number, perPage: number) {
  const pageCount = Math.max(1, Math.ceil(items.length / perPage))
  const current = Math.min(Math.max(1, page), pageCount)
  const start = (current - 1) * perPage
  return {
    items: items.slice(start, start + perPage),
    page: current,
    pageCount,
    /** 1-based numbers of the first and last item shown, for "Showing 1–6 of 10". */
    first: items.length === 0 ? 0 : start + 1,
    last: Math.min(start + perPage, items.length),
  }
}
