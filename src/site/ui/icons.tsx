import type { SVGProps } from 'react'

/** Line icons from the mock-up. They inherit the text colour and are hidden from screen readers. */
type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Icon({ size = 16, viewBox = '0 0 16 16', strokeWidth = 1.4, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      {...props}
    />
  )
}

export const ArrowRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </Icon>
)

export const DownloadIcon = (p: IconProps) => (
  <Icon size={14} {...p}>
    <path d="M8 2v9M4 7l4 4 4-4M3 14h10" />
  </Icon>
)

export const MoonIcon = (p: IconProps) => (
  <Icon size={18} viewBox="0 0 24 24" strokeWidth={1.5} {...p}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
  </Icon>
)

export const SunIcon = (p: IconProps) => (
  <Icon size={18} viewBox="0 0 24 24" strokeWidth={1.5} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
  </Icon>
)

export const MenuIcon = (p: IconProps) => (
  <Icon size={20} viewBox="0 0 24 24" strokeWidth={1.5} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
)

export const SearchIcon = (p: IconProps) => (
  <Icon size={18} viewBox="0 0 24 24" strokeWidth={1.5} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </Icon>
)

/** Icons for the call flow steps (24 px grid). */
const flowPaths = {
  form: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
      <path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
    </>
  ),
  speaker: (
    <>
      <path d="M4 10v4h4l5 4V6L8 10z" />
      <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </>
  ),
}

export type FlowIconName = keyof typeof flowPaths

export const FlowIcon = ({ name, ...p }: IconProps & { name: FlowIconName }) => (
  <Icon size={26} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" {...p}>
    {flowPaths[name]}
  </Icon>
)

/** An arrow that slides right when its parent `.group` (a card or link) is hovered. */
export const NudgeArrow = () => (
  <ArrowRightIcon className="transition-transform duration-400 ease-calm group-hover:translate-x-1.5" />
)

export const PlayIcon = (p: IconProps) => (
  <Icon fill="currentColor" stroke="none" {...p}>
    <path d="M4 2.5v11l9-5.5z" />
  </Icon>
)

export const PauseIcon = (p: IconProps) => (
  <Icon fill="currentColor" stroke="none" {...p}>
    <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />
  </Icon>
)
