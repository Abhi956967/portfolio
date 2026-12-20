/** Joins class names and skips empty ones, e.g. cn('a', isOn && 'b'). */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}
