export type NavLink = {
  label: string
  href: string
}

// Only the Pricing link points somewhere real: the other sections are out of scope for this task.
export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#' },
  { label: 'Products', href: '#' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#' },
  { label: 'Contact', href: '#' },
]
