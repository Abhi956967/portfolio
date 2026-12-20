/*
 * Tiny builders for Lexical rich text, enough to turn the sample article into Studio's body field:
 * paragraphs, H2 headings, bullet lists and the callout, code and video clip blocks.
 */

type SampleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: readonly string[] }
  | { type: 'callout'; title: string; text: string }
  | { type: 'code'; code: string }
  | { type: 'video'; caption: string }

const base = { direction: 'ltr' as const, format: '' as const, indent: 0, version: 1 }
const text = (value: string) => ({
  type: 'text',
  text: value,
  format: 0,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})
const block = (blockType: string, fields: Record<string, unknown>) => ({
  type: 'block',
  version: 2,
  format: '',
  fields: { blockType, blockName: '', ...fields },
})

/** One sample block as a Lexical node. */
function toNode(b: SampleBlock) {
  switch (b.type) {
    case 'p':
      return { ...base, type: 'paragraph', textFormat: 0, children: [text(b.text)] }
    case 'h2':
      return { ...base, type: 'heading', tag: 'h2', children: [text(b.text)] }
    case 'list':
      return {
        ...base,
        type: 'list',
        listType: 'bullet',
        tag: 'ul',
        start: 1,
        children: b.items.map((item, i) => ({
          ...base,
          type: 'listitem',
          value: i + 1,
          children: [text(item)],
        })),
      }
    case 'callout':
      return block('callout', { title: b.title, text: b.text })
    case 'code':
      return block('code', { code: b.code })
    case 'video':
      return block('videoClip', { caption: b.caption })
  }
}

/** A whole rich text value (Lexical's root) from sample blocks. */
export function richText(blocks: readonly SampleBlock[]) {
  return { root: { ...base, type: 'root', children: blocks.map(toNode) } }
}
