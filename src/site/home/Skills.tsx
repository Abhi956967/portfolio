import type { SkillGroup } from '@/site/data/get-site-info'
import { Highlight, Section } from '@/site/ui/SectionHead'
import { SkillList } from '@/site/ui/Tag'

/** 07 Skills and tools: one row per group, two columns on a laptop. */
export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <Section
      id="stack"
      compact
      num="07"
      title={
        <>
          Skills and <Highlight>tools</Highlight>
        </>
      }
      note="Data science, machine learning and production AI. (Sample list.)"
    >
      <div className="grid border-t border-line lg:grid-cols-2 lg:gap-x-10">
        {groups.map((group) => (
          <div
            key={group.title}
            className="grid items-baseline gap-2 border-b border-line py-3 sm:grid-cols-[168px_minmax(0,1fr)] sm:gap-4 sm:py-3.5"
          >
            <h3 className="caps text-[11px] font-medium leading-[1.4] tracking-[0.14em] text-accent sm:leading-[30px]">
              {group.title}
            </h3>
            <SkillList items={group.items} />
          </div>
        ))}
      </div>
    </Section>
  )
}
