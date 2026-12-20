import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

import { sampleProjects, sampleWriting } from '@/studio/seed/content'
import { seed } from '@/studio/seed/seed'

let payload: Payload

describe('Seed', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
    await seed(payload)
  })

  it('puts every sample project and piece of writing on the public site', async () => {
    const visitor = { overrideAccess: false, pagination: false, depth: 0 } as const
    const projects = await payload.find({ collection: 'projects', ...visitor })
    const writing = await payload.find({ collection: 'writing', ...visitor })
    const slugs = new Set([...projects.docs, ...writing.docs].map((doc) => doc.slug))
    for (const item of [...sampleProjects, ...sampleWriting]) expect(slugs).toContain(item.slug)
  })

  it('adds nothing the second time', async () => {
    expect(await seed(payload)).toEqual({ projects: 0, writing: 0, globals: [] })
  })

  it('gives articles a rich text body with headings and blocks', async () => {
    const { docs } = await payload.find({
      collection: 'writing',
      where: { slug: { equals: sampleWriting[0].slug } },
    })
    const types = docs[0].body?.root.children.map((node) => node.type)
    expect(types).toEqual(expect.arrayContaining(['paragraph', 'heading', 'list', 'block']))
  })

  it('links the Home demo to its project', async () => {
    const home = await payload.findGlobal({ slug: 'home', depth: 1 })
    expect(typeof home.demo?.project === 'object' && home.demo.project?.slug).toBe('outbound-voice-agent')
  })
})
