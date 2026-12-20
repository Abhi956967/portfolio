// Dates are stored as YYYY-MM-DD and shown in UTC, so the server and the browser print the same day.
const listFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
})
const longFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

/** "Dec 12, 2026", for lists. */
export const listDate = (iso: string) => listFormat.format(new Date(iso))

/** "12 Dec 2026", for an article's byline. */
export const longDate = (iso: string) => longFormat.format(new Date(iso))

/** The year, e.g. "2026". */
export const yearOf = (iso: string) => iso.slice(0, 4)
