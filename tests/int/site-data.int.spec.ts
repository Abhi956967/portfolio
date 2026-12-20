import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { getProjects } from '@/site/data/get-projects'
import { getHomeData } from '@/site/data/get-home'

let payload: Payload
const created: number[] = []

const draft = {
  title: 'Hidden draft project',
  summary: 'Only the owner sees this.',
  kind: 'Chat',
  year: 2026,
  cover: 'dots',
  tags: 'Test',
} as const

describe('What the site reads from Studio', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
    const doc = await payload.create({ collection: 'projects', data: draft, draft: true })
    created.push(doc.id)
  })

  afterAll(async () => {
    for (const id of created) await payload.delete({ collection: 'projects', id })
  })

  it('never includes drafts', async () => {
    const titles = (await getProjects()).map((project) => project.title)
    expect(titles).not.toContain(draft.title)
    expect(titles.length).toBeGreaterThan(0)
  })

  it('turns Home data into what the sections need', async () => {
    const home = await getHomeData()
    expect(home.demo?.slug).toBe('outbound-voice-agent')
    expect(home.demo?.demo.chapters.length).toBeGreaterThan(0)
    // Studio counts failed questions from 1 (8, 23, 34); the squares count from 0.
    expect([...home.evals.failed]).toEqual([7, 22, 33])
    expect(home.featured.every((project) => project.visual && project.metrics)).toBe(true)
  })
})
