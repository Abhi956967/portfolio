import type { Access } from 'payload'

/** Studio has one user, the owner, so any signed-in user may change content. */
export const isOwner: Access = ({ req }) => Boolean(req.user)
