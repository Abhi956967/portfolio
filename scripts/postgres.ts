import { spawn } from 'node:child_process'
import { closeSync, openSync } from 'node:fs'

/**
 * Runs Postgres tools (pg_dump, pg_restore, psql) from the database's own Docker image, the same
 * one docker-compose.yml and CI use, so the tools always match the server's version and nothing
 * has to be installed on the machine.
 */
const IMAGE = 'pgvector/pgvector:pg17'
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]'])

/**
 * The connection as libpq variables. Passed to the container as environment, not arguments, so
 * the password never shows in the process list. Inside the container "localhost" is the
 * container itself, so a local database is reached through host.docker.internal.
 */
function connectionEnv(url: string): Record<string, string> {
  const u = new URL(url)
  return {
    PGHOST: LOCAL_HOSTS.has(u.hostname) ? 'host.docker.internal' : u.hostname,
    PGPORT: u.port || '5432',
    PGUSER: decodeURIComponent(u.username),
    PGPASSWORD: decodeURIComponent(u.password),
    PGDATABASE: databaseName(url),
    PGSSLMODE: u.searchParams.get('sslmode') ?? 'prefer',
  }
}

export const databaseName = (url: string) => decodeURIComponent(new URL(url).pathname.slice(1))

/** The same server and login, another database. */
export function withDatabase(url: string, name: string): string {
  const u = new URL(url)
  u.pathname = `/${name}`
  return u.toString()
}

type Io = { input?: string; output?: string }

/**
 * Runs one tool against the database at `url`. `input` is a file sent to its stdin, `output` a file
 * its stdout is written to; without `output` the stdout text is returned.
 */
export function pgTool(url: string, args: string[], io: Io = {}): Promise<string> {
  const vars = connectionEnv(url)
  const stdin = io.input ? openSync(io.input, 'r') : 'ignore'
  const stdout = io.output ? openSync(io.output, 'w') : 'pipe'
  const docker = [
    'run',
    '--rm',
    ...(io.input ? ['-i'] : []),
    '--add-host=host.docker.internal:host-gateway',
    ...Object.keys(vars).flatMap((name) => ['-e', name]),
    IMAGE,
    ...args,
  ]
  const child = spawn('docker', docker, { env: { ...process.env, ...vars }, stdio: [stdin, stdout, 'pipe'] })
  let text = ''
  let errors = ''
  child.stdout?.on('data', (chunk: Buffer) => (text += chunk))
  child.stderr?.on('data', (chunk: Buffer) => (errors += chunk))
  return new Promise((resolve, reject) => {
    child.on('error', reject)
    child.on('close', (code) => {
      for (const fd of [stdin, stdout]) if (typeof fd === 'number') closeSync(fd)
      if (code === 0) resolve(text)
      else reject(new Error(`${args[0]} failed (exit ${code}): ${errors.trim()}`))
    })
  })
}
