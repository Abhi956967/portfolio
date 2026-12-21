import type { CollectionConfig } from 'payload'

/**
 * Counters for src/server/rate-limit.ts: one row per key and time window. It is a Payload
 * collection only so the table ships in a migration; it is hidden in Studio and closed to the API.
 */
export const RateLimits: CollectionConfig = {
  slug: 'rate-limits',
  admin: { hidden: true },
  access: { create: () => false, read: () => false, update: () => false, delete: () => false },
  timestamps: false,
  indexes: [{ fields: ['key', 'start'], unique: true }],
  fields: [
    { name: 'key', type: 'text', required: true },
    /** When the window began, in milliseconds since 1970; indexed so old rows are cleared fast. */
    { name: 'start', type: 'number', required: true, index: true },
    { name: 'count', type: 'number', required: true },
  ],
}
