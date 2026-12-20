/** Choices shared by projects and writing; the site's filters and covers use the same values. */
export const coverOptions = ['rings', 'grid', 'bars', 'tiles', 'dots']

/** Drafts, history and autosave for content the owner writes over time. */
export const draftVersions = {
  drafts: { autosave: { interval: 2000 }, schedulePublish: true },
  maxPerDoc: 50,
}
