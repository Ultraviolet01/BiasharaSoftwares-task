import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.png'
import { navLinks } from '../data/navigation'
import Container from './Container'
import MenuToggleIcon from './MenuToggleIcon'
import { buttonClasses } from './buttonStyles'

// Matches Tailwind's `lg` breakpoint, where the full navigation is shown.
const DESKTOP_QUERY = '(min-width: 1024px)'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    // Close with Escape and hand focus back to the button that opened the menu.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    // Close if the window grows to desktop size, where the menu button is hidden.
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const handleResize = () => {
      if (desktop.matches) setIsMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    desktop.addEventListener('change', handleResize)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', handleResize)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <Container className="flex h-16 items-center justify-between sm:h-[76px]">
        <a href="#home" className="shrink-0 rounded-md">
          <img
            src={logo}
            alt="Biashara Softwares, Smart Tech For Business"
            width={280}
            height={85}
            className="h-9 w-auto sm:h-10"
          />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link, index) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-current={index === 0 ? 'page' : undefined}
                  className="relative rounded-md text-base font-medium text-muted transition-colors after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform after:duration-300 after:ease-out-soft hover:text-brand hover:after:scale-x-100 aria-[current=page]:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#pricing"
          className={buttonClasses('primary', 'sm', 'hidden lg:inline-flex')}
        >
          Get a quote
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="grid size-10 place-items-center rounded-btn border border-line text-navy transition-[background-color,transform] duration-200 hover:bg-lavender active:scale-95 lg:hidden"
        >
          <MenuToggleIcon isOpen={isMenuOpen} />
        </button>
      </Container>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        // `invisible` (visibility: hidden) keeps the closed menu out of the tab order and
        // away from screen readers, while still letting it fade and slide.
        className={`absolute inset-x-0 top-full border-b border-line bg-white shadow-lg shadow-navy/5 transition-[opacity,transform,visibility] duration-300 ease-out-soft lg:hidden ${
          isMenuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <Container className="py-4">
          <ul className="flex flex-col">
            {navLinks.map((link, index) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={index === 0 ? 'page' : undefined}
                  className="block rounded-btn px-3 py-3 text-base font-medium text-navy transition-[background-color,padding] duration-200 hover:bg-lavender hover:pl-4 aria-[current=page]:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#pricing"
            onClick={closeMenu}
            className={buttonClasses('primary', 'md', 'mt-3 flex w-full')}
          >
            Get a quote
          </a>
        </Container>
      </nav>
    </header>
  )
}

export default Header
