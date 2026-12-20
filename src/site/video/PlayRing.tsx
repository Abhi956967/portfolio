/** The 108 px round "Play" mark with a soft pulsing ring. Its parent sets the size and position. */
export function PlayRing({ label }: { label: string }) {
  return (
    <>
      <span className="absolute inset-0 animate-ring rounded-full border border-accent opacity-25" />
      <span className="caps absolute inset-0 grid place-items-center rounded-full border border-accent bg-bg text-accent-2 transition-colors duration-400 group-enabled/play:group-hover/stage:bg-accent-2 group-enabled/play:group-hover/stage:text-on-accent">
        {label}
      </span>
    </>
  )
}
