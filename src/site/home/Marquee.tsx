import { marquee } from '@/site/data/sample-data'

/** A slow band of skills. The list is drawn twice so the loop has no gap. */
export function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-line py-2.5">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-6 pr-6 font-serif text-[14px] whitespace-nowrap">
            {marquee.map((item) => (
              <span key={item} className="contents">
                <span>{item}</span>
                <i className="size-[7px] rotate-45 bg-accent" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
