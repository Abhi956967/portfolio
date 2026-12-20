type Point = { title: string; text: string }

/** Three short points under a line, side by side from 1024 px (About me, a case study's problem). */
export function PointColumns({ items }: { items: Point[] }) {
  return (
    <div className="grid gap-6 border-t border-line pt-3.5 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.title}>
          <h3 className="caps mb-3 font-medium text-accent">{item.title}</h3>
          <p className="text-[15px] leading-normal text-muted">{item.text}</p>
        </div>
      ))}
    </div>
  )
}
