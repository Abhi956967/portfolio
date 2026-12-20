import { CopyButton } from '@/site/ui/CopyButton'
import { PlayRing } from '@/site/video/PlayRing'

/** One piece of written text: Studio article bodies use it for their headings and blocks; the privacy page for all of it. */
export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'callout'; title: string; text: string }
  | { type: 'code'; code: string }
  | { type: 'video'; src: string | null; caption: string }
  | { type: 'list'; items: string[] }

/** Bullet or numbered list style, shared with Studio article bodies. */
export const listClass = (tag: 'ul' | 'ol') =>
  `my-[17px] flex flex-col gap-2 pl-[22px] ${tag === 'ol' ? 'list-decimal' : 'list-disc'}`

/** One piece of an article body (also used by the privacy page). */
export function ArticleBlockView({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>
    case 'h2':
      return (
        <h2 id={block.id} className="mt-4 scroll-mt-[100px] font-serif text-[21.84px] leading-[1.2]">
          {block.text}
        </h2>
      )
    case 'callout':
      return (
        <div className="rounded-r-xl border-l-[3px] border-accent bg-accent/8 px-[22px] py-[18px] text-body leading-[1.75]">
          <strong>{block.title}</strong> {block.text}
        </div>
      )
    case 'code':
      return (
        <pre className="relative my-3.5 overflow-x-auto rounded-[14px] bg-code-bg p-[22px] font-mono text-[14px] leading-[1.7] text-code-ink">
          <CopyButton
            text={block.code}
            label="Copy"
            className="caps absolute top-2.5 right-2.5 min-h-[34px] rounded-full border border-code-line px-3"
          />
          <code>{block.code}</code>
        </pre>
      )
    case 'video':
      return (
        <figure className="my-1 flex flex-col gap-2.5">
          {block.src ? (
            <video
              src={block.src}
              controls
              preload="metadata"
              className="aspect-video w-full rounded-[14px] border border-line bg-surface"
            />
          ) : (
            <div className="relative aspect-video rounded-[14px] border border-line bg-surface bg-[radial-gradient(90%_80%_at_50%_0%,rgb(var(--glow)/0.18),transparent_70%)]">
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 -mt-[54px] -ml-[54px] size-[108px]"
              >
                <PlayRing label="Soon" />
              </span>
            </div>
          )}
          <figcaption className="text-note text-muted">
            {block.caption}
            {!block.src && ' Video coming soon.'}
          </figcaption>
        </figure>
      )
    case 'list':
      return (
        <ul className={listClass('ul')}>
          {block.items.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      )
  }
}
