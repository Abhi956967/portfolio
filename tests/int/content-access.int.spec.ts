import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

let payload: Payload
const created: { collection: 'projects' | 'writing'; id: number }[] = []

const project = (title: string) => ({
  title,
  summary: 'Test project.',
  kind: 'Voice' as const,
  year: 2026,
  cover: 'rings' as const,
  tags: 'Test',
})

/** Creates a project as the owner (published or draft) and remembers it for clean-up. */
async function makeProject(title: string, status: 'published' | 'draft') {
  const data = { ...project(title), _status: status }
  const doc =
    status === 'draft'
      ? await payload.create({ collection: 'projects', data, draft: true })
      : await payload.create({ collection: 'projects', data })
  created.push({ collection: 'projects', id: doc.id })
  return doc
}

/** What a visitor (no user) gets when looking a slug up. */
async function publicFind(collection: 'projects' | 'writing', slug: string) {
  const { docs } = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    overrideAccess: false,
  })
  return docs
}

describe('Content access and drafts', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  afterAll(async () => {
    for (const { collection, id } of created) await payload.delete({ collection, id })
  })

  it('makes the slug from the title, cleaned', async () => {
    const doc = await makeProject('Test: Voice Agent #1', 'published')
    expect(doc.slug).toBe('test-voice-agent-1')
  })

  it('refuses a second item with the same slug', async () => {
    await makeProject('Test duplicate', 'published')
    await expect(makeProject('Test duplicate', 'published')).rejects.toThrow()
  })

  it('lets several untitled drafts exist at once (Studio autosave makes one per new item)', async () => {
    for (let i = 0; i < 2; i++) {
      const doc = await payload.create({ collection: 'projects', data: {} as never, draft: true })
      created.push({ collection: 'projects', id: doc.id })
      expect(doc.slug ?? null).toBeNull()
    }
  })

  it('shows visitors published projects and never drafts', async () => {
    await makeProject('Test published', 'published')
    await makeProject('Test draft only', 'draft')
    expect(await publicFind('projects', 'test-published')).toHaveLength(1)
    expect(await publicFind('projects', 'test-draft-only')).toHaveLength(0)
  })

  it('keeps showing the published text while a newer draft is being edited', async () => {
    const doc = await makeProject('Test live', 'published')
    await payload.update({
      collection: 'projects',
      id: doc.id,
      data: { summary: 'Unfinished draft.' },
      draft: true,
    })
    const [live] = await publicFind('projects', 'test-live')
    expect(live.summary).toBe('Test project.')
  })

  it('hides an item again when it is unpublished', async () => {
    const doc = await makeProject('Test unpublish', 'published')
    await payload.update({ collection: 'projects', id: doc.id, data: { _status: 'draft' } })
    expect(await publicFind('projects', 'test-unpublish')).toHaveLength(0)
  })

  it('does not let visitors create, change or delete content', async () => {
    const doc = await makeProject('Test locked', 'published')
    const asVisitor = { overrideAccess: false } as const
    await expect(
      payload.create({ collection: 'projects', data: project('Test visitor'), ...asVisitor }),
    ).rejects.toThrow()
    await expect(
      payload.update({ collection: 'projects', id: doc.id, data: { title: 'Changed' }, ...asVisitor }),
    ).rejects.toThrow()
    await expect(payload.delete({ collection: 'projects', id: doc.id, ...asVisitor })).rejects.toThrow()
  })

  it('shows visitors published writing and never drafts', async () => {
    const base = {
      summary: 'Test.',
      kind: 'Note' as const,
      topic: 'Voice' as const,
      cover: 'dots' as const,
      minutes: 2,
      publishedAt: new Date().toISOString(),
    }
    const live = await payload.create({
      collection: 'writing',
      data: { ...base, title: 'Test note live', _status: 'published' },
    })
    const draft = await payload.create({
      collection: 'writing',
      data: { ...base, title: 'Test note draft', _status: 'draft' },
      draft: true,
    })
    created.push({ collection: 'writing', id: live.id }, { collection: 'writing', id: draft.id })
    expect(await publicFind('writing', 'test-note-live')).toHaveLength(1)
    expect(await publicFind('writing', 'test-note-draft')).toHaveLength(0)
  })
})
