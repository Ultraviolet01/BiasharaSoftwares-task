import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

// Decorative icons: hidden from screen readers, the surrounding text carries the meaning.
const base: IconProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={3} {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={2.25} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
