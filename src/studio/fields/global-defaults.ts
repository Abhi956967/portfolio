import type { GlobalConfig } from 'payload'

import { isOwner } from '../access/is-owner'
import { refreshOnGlobalChange } from '../hooks/refresh-site'

/**
 * Settings and page texts: anyone may read them (the site shows them), only the owner changes them.
 * Changes go live on save (the site refreshes), with the last 20 saves kept so one can be restored.
 */
export const globalDefaults: Pick<GlobalConfig, 'access' | 'versions' | 'hooks'> = {
  access: { read: () => true, update: isOwner },
  versions: { max: 20 },
  hooks: { afterChange: [refreshOnGlobalChange] },
}
