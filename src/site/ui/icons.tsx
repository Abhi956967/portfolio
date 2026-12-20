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
