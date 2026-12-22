import Link from 'next/link'

import { cn } from '@/lib/cn'
import { canPlayVideo, type Project } from '@/site/data/content'
import { linkCardClass } from '@/site/ui/Card'
import { Cover } from '@/site/ui/Cover'
import { NudgeArrow, PlayIcon } from '@/site/ui/icons'
import { TechTags } from '@/site/ui/Tag'

/** A card in the full project list. A project whose video can play opens the case study at its demo. */
export function ProjectTile({ project }: { project: Project }) {
  const hasVideo = canPlayVideo(project)
  return (
    <Link
      href={`/projects/${project.slug}${hasVideo ? '#demo' : ''}`}
      className={cn(linkCardClass, 'flex-1')}
    >
      <div className="relative">
        <Cover kind={project.cover} className="h-[170px] border-b border-line" />
        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-[11px] py-1.5 font-mono text-[11px] leading-[1.3] font-medium">
          {hasVideo && <PlayIcon size={12} />}
          {hasVideo ? 'Video' : 'Case study'}
        </span>
      </div>
      <div className="flex flex-1 flex-col items-start gap-1.5 px-5 pt-4 pb-5">
        <TechTags>
          {project.kind} · {project.year}
        </TechTags>
        {/* h2: the tiles sit right under the page title, so h3 would skip a level. */}
        <h2 className="font-serif text-h3">{project.title}</h2>
        <p className="text-note text-muted">{project.summary}</p>
        <TechTags>{project.tags}</TechTags>
        <span className="caps mt-auto inline-flex items-center gap-2.5 pt-2 text-accent-2">
          {hasVideo ? 'Watch video' : 'Read case study'}
          <NudgeArrow />
        </span>
      </div>
    </Link>
  )
}
