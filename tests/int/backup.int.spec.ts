import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

import { afterAll, describe, expect, it } from 'vitest'

import { backup, DUMP } from '../../scripts/backup'
import { databaseName, pgTool } from '../../scripts/postgres'
import { restoreAsNew, restoreOver } from '../../scripts/restore'
import { TEST_DATABASE_URL } from '../helpers/test-database'

// Backs up the test database, restores it, and checks every table came back with the same number
// of rows. Runs the tools in Docker, as pnpm db:backup does (CI has Docker too).
const COUNTS = `SELECT table_name || '=' || (xpath('/row/c/text()', query_to_xml(
  format('SELECT count(*) AS c FROM %I.%I', table_schema, table_name), false, true, '')))[1]::text
FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE' ORDER BY 1`

const tableCounts = async (url: string) =>
  (await pgTool(url, ['psql', '-At', '-c', COUNTS])).trim().split('\n')

describe('pnpm db:backup and db:restore', { timeout: 120_000 }, () => {
  const work = mkdtempSync(path.join(tmpdir(), 'portfolio-backup-'))
  const media = path.join(work, 'media')
  let restored = ''

  afterAll(async () => {
    if (restored) {
      await pgTool(TEST_DATABASE_URL, ['psql', '-c', `DROP DATABASE IF EXISTS "${databaseName(restored)}"`])
    }
    rmSync(work, { recursive: true, force: true })
  })

  it('backs up the database and the media files, and restores them into a new database', async () => {
    mkdirSync(media)
    writeFileSync(path.join(media, 'photo.png'), 'not really a picture')
    const folder = await backup({ url: TEST_DATABASE_URL, root: path.join(work, 'backups'), media })
    expect(existsSync(path.join(folder, DUMP))).toBe(true)
    expect(existsSync(path.join(folder, 'media', 'photo.png'))).toBe(true)

    restored = await restoreAsNew(folder, { url: TEST_DATABASE_URL })
    expect(databaseName(restored)).toMatch(/^portfolio_test_restore_\d+$/)
    const counts = await tableCounts(restored)
    expect(counts.length).toBeGreaterThan(10)
    expect(counts).toEqual(await tableCounts(TEST_DATABASE_URL))
  })

  it('gives each backup its own folder, even two in the same second', async () => {
    const root = path.join(work, 'same-second')
    const [first, second] = await Promise.all([
      backup({ url: TEST_DATABASE_URL, root, media }),
      backup({ url: TEST_DATABASE_URL, root, media }),
    ])
    expect(first).not.toBe(second)
    expect(existsSync(path.join(first, DUMP)) && existsSync(path.join(second, DUMP))).toBe(true)
  })

  it('restoring over a database saves what was there first, and puts the media files back', async () => {
    const folder = await backup({ url: TEST_DATABASE_URL, root: path.join(work, 'backups'), media })
    rmSync(media, { recursive: true })
    // Over the restored copy from the first test, never over the test database itself.
    const safety = await restoreOver(folder, { url: restored, media, root: path.join(work, 'safety') })
    expect(existsSync(path.join(safety, DUMP))).toBe(true)
    expect(existsSync(path.join(media, 'photo.png'))).toBe(true)
    expect(await tableCounts(restored)).toEqual(await tableCounts(TEST_DATABASE_URL))
  })
})
