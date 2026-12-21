import { randomInt } from 'node:crypto'

/**
 * A made-up client address that no earlier test or run has used. The rate limits remember an
 * address for an hour, so tests that share one would block each other. 10.0.0.0/8 gives about
 * 16 million choices, so two picks practically never meet.
 */
export function freshIp(): string {
  return `10.${randomInt(256)}.${randomInt(256)}.${randomInt(1, 255)}`
}
