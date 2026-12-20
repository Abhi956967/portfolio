import type { GlobalConfig } from 'payload'

import { isOwner } from '../access/is-owner'

/**
 * Settings and page texts: anyone may read them (the site shows them), only the owner changes them.
 * Changes go live on save, with the last 20 saves kept so one can be restored.
 */
export const globalDefaults: Pick<GlobalConfig, 'access' | 'versions'> = {
  access: { read: () => true, update: isOwner },
  versions: { max: 20 },
}
