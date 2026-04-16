'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/shop', label: 'Shop' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const isHome = pathname === '/'

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || !isHome
          ? 'bg-white shadow-sm border-b border-gray-100'
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className={clsx(
            'font-serif text-xl font-bold tracking-tight transition-colors duration-200',
            scrolled || !isHome ? 'text-nearblack' : 'text-white'
          )}
        >
          Clearridge<span className="text-forest">.</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={clsx(
                  'font-sans text-sm font-medium tracking-wide transition-colors duration-150',
                  pathname === href
                    ? 'text-forest border-b-2 border-forest pb-0.5'
                    : scrolled || !isHome
                    ? 'text-gray-600 hover:text-forest'
                    : 'text-white/90 hover:text-white'
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className={clsx(
              'font-sans text-sm font-semibold px-5 py-2.5 rounded-sm transition-all duration-200',
              scrolled || !isHome
                ? 'bg-forest text-white hover:bg-forest-light'
                : 'bg-white text-forest hover:bg-cream'
            )}
          >
            Book a Call
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className={clsx(
            'md:hidden p-2 rounded-sm transition-colors',
            scrolled || !isHome ? 'text-nearblack' : 'text-white'
          )}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="sr-only">Menu</span>
          <div className="w-5 space-y-1.5">
            <span
              className={clsx(
                'block h-0.5 bg-current transition-all duration-200',
                menuOpen && 'rotate-45 translate-y-2'
              )}
            />
            <span
              className={clsx(
                'block h-0.5 bg-current transition-all duration-200',
                menuOpen && 'opacity-0'
              )}
            />
            <span
              className={clsx(
                'block h-0.5 bg-current transition-all duration-200',
                menuOpen && '-rotate-45 -translate-y-2'
              )}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={clsx(
          'md:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300',
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <ul className="px-4 py-4 space-y-1">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={clsx(
                  'block px-3 py-2.5 font-sans text-sm font-medium rounded-sm transition-colors',
                  pathname === href
                    ? 'bg-forest/10 text-forest'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-forest'
                )}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link href="/contact" className="btn-primary w-full text-center">
              Book a Free Discovery Call
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}
