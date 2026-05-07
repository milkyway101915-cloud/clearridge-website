import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PricingCalculator from '@/components/PricingCalculator'

export const metadata: Metadata = {
  title: 'Services & Pricing',
  description:
    'Transparent, flat-rate pricing for websites, social media, SEO, AI chatbots, and more. Build your custom package with our interactive calculator.',
}

const included = [
  'Mobile-responsive design on all devices',
  'Performance optimized for Core Web Vitals',
  'On-page SEO setup included with every site',
  'Hosting and domain guidance',
  'Dedicated point of contact — always Malachi',
  'Plain-English progress updates throughout',
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-nearblack overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=1920&q=60"
            alt="Forest floor with ferns"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-sans text-sm font-semibold text-sage uppercase tracking-widest mb-4">
            Services & Pricing
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6 max-w-3xl">
            Transparent pricing. Zero surprises.
          </h1>
          <p className="font-sans text-lg text-white/70 max-w-2xl leading-relaxed mb-8">
            Every price is published up front. Use the interactive calculator below to build your package and see your exact investment before we ever speak.
          </p>
          <Link href="/contact" className="btn-white">
            Book a Free Discovery Call
          </Link>
        </div>
      </section>

      {/* What's always included */}
      <section className="py-16 bg-cream border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-6">
            Always Included
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {included.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <svg className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-sans text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-3">
              Build Your Package
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-nearblack mb-4">
              Interactive Pricing Calculator
            </h2>
            <p className="font-sans text-base text-gray-500 leading-relaxed">
              Toggle services on and off to see your live totals update in real time. Bundle three or more monthly services to unlock a 10% discount.
            </p>
          </div>
          <PricingCalculator />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-nearblack mb-10 text-center">Common Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: 'How long does a typical website project take?',
                a: 'A Starter Website typically takes 1–2 weeks. Professional and Premium sites are 3–5 weeks depending on content readiness. We always give you a clear timeline before we start.',
              },
              {
                q: 'Do I need to provide my own copy and photos?',
                a: 'Not necessarily. Basic copywriting guidance and curated stock photography are included. For professional copywriting, we can quote that separately.',
              },
              {
                q: 'Can I start with a small package and upgrade later?',
                a: 'Absolutely. Most clients start with a Starter or Professional site and add SEO or social media once they see results. Everything is designed to grow with you.',
              },
              {
                q: 'What does the monthly hosting include?',
                a: 'Managed hosting on fast infrastructure, SSL certificates, monthly security updates, uptime monitoring, and a dedicated contact for any urgent issues.',
              },
              {
                q: 'Is there a contract for monthly services?',
                a: 'No long-term contracts. Monthly services renew month-to-month. We earn your business every month — not through fine print.',
              },
              {
                q: 'How does social media management work?',
                a: 'You choose content-only (we create, you post) or full management (we run everything). Pricing is per platform so you only pay for what you actually need.',
              },
              {
                q: 'What is the Digital Course?',
                a: 'A practical video and PDF course built for local business owners covering how to use AI tools to save time, cut costs, and grow faster. No tech background needed — just a willingness to learn.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="bg-white border border-gray-200 rounded-sm p-6">
                <h3 className="font-serif text-lg text-nearblack mb-2">{q}</h3>
                <p className="font-sans text-sm text-gray-600 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-forest">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-white mb-5">
            Not sure which package is right for you?
          </h2>
          <p className="font-sans text-base text-white/70 mb-8 leading-relaxed">
            Book a free call and we&apos;ll walk through your options together — no pressure, no hard sell.
          </p>
          <Link href="/contact" className="btn-white">
            Get Your Custom Quote
          </Link>
        </div>
      </section>
    </>
  )
}