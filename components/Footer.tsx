import Link from 'next/link'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/shop', label: 'Shop' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-nearblack text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="font-serif text-2xl font-bold text-white">
              Clearridge<span className="text-sage">.</span>
            </Link>
            <p className="font-sans text-sm text-gray-400 leading-relaxed max-w-xs">
              AI-powered websites and digital systems for local businesses that are ready to grow.
            </p>
            <div className="space-y-1">
              <p className="font-sans text-sm text-gray-400">Owings Mills, MD</p>
              <a
                href="mailto:malachi@clearridgedigital.com"
                className="font-sans text-sm text-sage hover:text-white transition-colors"
              >
                malachi@clearridgedigital.com
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-widest text-gray-500 mb-5">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="space-y-5">
            <h3 className="font-serif text-sm uppercase tracking-widest text-gray-500">
              Ready to grow?
            </h3>
            <p className="font-sans text-sm text-gray-400 leading-relaxed">
              Book a free 30-minute discovery call. No pitch, no pressure — just an honest conversation about your goals.
            </p>
            <Link href="/contact" className="btn-white text-sm px-5 py-2.5">
              Book a Free Call
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-gray-600">
            &copy; 2025 Clearridge Digital LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="font-sans text-xs text-gray-600 hover:text-gray-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="font-sans text-xs text-gray-600 hover:text-gray-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
