import { cpSync, existsSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import { env } from '../src/lib/env'

import { pgTool } from './postgres'

/** File and folder names inside one backup folder. */
export const DUMP = 'database.dump'
export const MEDIA = 'media'

/** A sortable, file-safe time: 2026-12-21T18-05-01. */
export const stamp = () => new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)

type BackupOptions = { url?: string; root?: string; media?: string }

/**
 * A new, empty folder for one backup. Two backups in the same second get -2, -3 and so on, so a
 * backup never writes over another (restore --replace takes one right before restoring).
 */
function newFolder(root: string): string {
  mkdirSync(root, { recursive: true })
  const base = path.join(root, stamp())
  for (let n = 1; ; n++) {
    const folder = n === 1 ? base : `${base}-${n}`
    try {
      mkdirSync(folder)
      return folder
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error
    }
  }
}

/**
 * `pnpm db:backup`: one folder under backups/ (git-ignored) with the database dump and a copy of the
 * uploaded files, which live in media/ until R2 takes over. Returns the folder.
 */
export async function backup({
  url = env.DATABASE_URL,
  root = 'backups',
  media = MEDIA,
}: BackupOptions = {}) {
  const folder = newFolder(root)
  await pgTool(url, ['pg_dump', '--format=custom', '--no-owner', '--no-privileges'], {
    output: path.join(folder, DUMP),
  })
  if (existsSync(media)) cpSync(media, path.join(folder, MEDIA), { recursive: true })
  return folder
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  console.log(`Backup saved in ${await backup()}`)
}
