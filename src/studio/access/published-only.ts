import type { Access } from 'payload'

/** The owner sees everything; everyone else sees published items only, never drafts. */
export const publishedOnly: Access = ({ req }) => (req.user ? true : { _status: { equals: 'published' } })
