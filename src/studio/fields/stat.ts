import type { Field } from 'payload'

/** A big value with a small label under it, as in facts, results and proof-number rows. */
export const statFields: Field[] = [
  { name: 'value', type: 'text', required: true },
  { name: 'label', type: 'text', required: true },
]
