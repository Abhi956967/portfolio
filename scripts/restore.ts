import { cpSync, existsSync, rmSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import { env } from '../src/lib/env'

import { backup, DUMP, MEDIA, stamp } from './backup'
import { databaseName, pgTool, withDatabase } from './postgres'

const RESTORE_FLAGS = ['--no-owner', '--no-privileges', '--exit-on-error']

/** `root` is where the safety backup of restoreOver goes. */
type RestoreOptions = { url?: string; media?: string; root?: string }

/**
 * Restores a backup into a new database next to the one at `url` and returns its address. Nothing
 * that exists is touched, so it is always safe to run; point DATABASE_URL at it to look around.
 */
export async function restoreAsNew(folder: string, { url = env.DATABASE_URL }: RestoreOptions = {}) {
  const name = `${databaseName(url)}_restore_${stamp().replace(/\D/g, '')}`
  await pgTool(url, ['psql', '-v', 'ON_ERROR_STOP=1', '-c', `CREATE DATABASE "${name}"`])
  // pg_restore needs --dbname; without it, it prints SQL instead of restoring.
  await pgTool(url, ['pg_restore', `--dbname=${name}`, ...RESTORE_FLAGS], { input: dumpIn(folder) })
  return withDatabase(url, name)
}

/**
 * Restores a backup over the database at `url` and over media/, after taking a fresh backup of
 * both, which is returned so the step can be undone.
 */
export async function restoreOver(
  folder: string,
  { url = env.DATABASE_URL, media = MEDIA, root }: RestoreOptions = {},
) {
  const dump = dumpIn(folder)
  const safety = await backup({ url, media, root })
  await pgTool(
    url,
    [
      'pg_restore',
      `--dbname=${databaseName(url)}`,
      '--clean',
      '--if-exists',
      '--single-transaction',
      ...RESTORE_FLAGS,
    ],
    { input: dump },
  )
  rmSync(media, { recursive: true, force: true })
  const files = path.join(folder, MEDIA)
  if (existsSync(files)) cpSync(files, media, { recursive: true })
  return safety
}

function dumpIn(folder: string): string {
  const dump = path.join(folder, DUMP)
  if (!existsSync(dump)) throw new Error(`No ${DUMP} in ${folder}. Pass a folder made by pnpm db:backup.`)
  return dump
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [folder, flag] = process.argv.slice(2)
  if (!folder) throw new Error('Usage: pnpm db:restore <backup folder> [--replace]')
  if (flag === '--replace') {
    const safety = await restoreOver(folder)
    console.log(`Restored over the database and media/. What was there before is saved in ${safety}`)
  } else {
    const restored = await restoreAsNew(folder)
    console.log(`Restored into a new database, ${databaseName(restored)}. Nothing else was changed.`)
  }
}
