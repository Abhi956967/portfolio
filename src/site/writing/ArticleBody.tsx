import type {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedHeadingNode,
  SerializedLinkNode,
} from '@payloadcms/richtext-lexical'
import type { SerializedEditorState, SerializedLexicalNode } from '@payloadcms/richtext-lexical/lexical'
import { type JSXConvertersFunction, LinkJSXConverter, RichText } from '@payloadcms/richtext-lexical/react'

import { slugify } from '@/lib/slugify'
import { fileUrl } from '@/site/data/payload'
import type { Media } from '@/studio/payload-types'

import { ArticleBlockView, listClass } from './ArticleBlockView'

type Body = SerializedEditorState

/** The article's own blocks from Studio (see the Writing collection's body field). */
type Blocks =
  | SerializedBlockNode<{ blockType: 'callout'; title: string; text: string }>
  | SerializedBlockNode<{ blockType: 'code'; code: string }>
  | SerializedBlockNode<{ blockType: 'videoClip'; video: number | Media | null; caption?: string | null }>

/** All the text inside a node, for heading ids and the contents list. */
function plainText(node: SerializedLexicalNode): string {
  if ('text' in node && typeof node.text === 'string') return node.text
  const children = 'children' in node ? (node.children as SerializedLexicalNode[]) : []
  return children.map(plainText).join('')
}

const isH2 = (node: SerializedLexicalNode): node is SerializedHeadingNode =>
  node.type === 'heading' && (node as SerializedHeadingNode).tag === 'h2'

/** The H2 headings of a body, with the ids the page gives them, for "On this page". */
export function headingsOf(body: Body | null): { id: string; text: string }[] {
  return (body?.root.children ?? []).filter(isH2).map((node) => {
    const text = plainText(node)
    return { id: slugify(text), text }
  })
}

/** A link to another project or piece of writing in Studio points to its public page. */
const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { relationTo, value } = linkNode.fields.doc ?? {}
  const slug = typeof value === 'object' && value && 'slug' in value ? value.slug : ''
  return relationTo === 'projects' ? `/projects/${slug}` : `/writing/${slug}`
}

/** Site styles for each kind of node; anything not listed uses Payload's plain HTML. */
const converters: JSXConvertersFunction<DefaultNodeTypes | Blocks> = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
  heading: ({ node, nodesToJSX }) => {
    if (node.tag !== 'h2')
      return <h3 className="mt-2 text-[19px] font-semibold">{nodesToJSX({ nodes: node.children })}</h3>
    const text = plainText(node)
    return <ArticleBlockView block={{ type: 'h2', id: slugify(text), text }} />
  },
  list: ({ node, nodesToJSX }) => {
    const Tag = node.tag === 'ol' ? 'ol' : 'ul'
    return <Tag className={listClass(Tag)}>{nodesToJSX({ nodes: node.children })}</Tag>
  },
  blocks: {
    callout: ({ node }) => <ArticleBlockView block={{ type: 'callout', ...node.fields }} />,
    code: ({ node }) => <ArticleBlockView block={{ type: 'code', code: node.fields.code }} />,
    videoClip: ({ node }) => (
      <ArticleBlockView
        block={{ type: 'video', src: fileUrl(node.fields.video), caption: node.fields.caption ?? '' }}
      />
    ),
  },
})

/** An article body from Studio, in the site's article styles. */
export function ArticleBody({ body }: { body: Body }) {
  return <RichText data={body} converters={converters} disableContainer />
}
