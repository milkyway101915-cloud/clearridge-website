import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Shop',
  description:
    'Digital products and branded merch from Clearridge Digital — coming soon.',
}

export default function ShopPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-nearblack overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1920&q=60"
            alt="Forest path"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-sans text-sm font-semibold text-sage uppercase tracking-widest mb-4">
            Clearridge Shop
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
            Something good is coming.
          </h1>
          <p className="font-sans text-lg text-white/60 max-w-xl mx-auto leading-relaxed">
            We&apos;re building out our digital product library and branded merch line. Check back soon — or get notified when we launch.
          </p>
        </div>
      </section>

      {/* Digital Products Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="font-serif text-2xl sm:text-3xl text-nearblack">Digital Products</h2>
              <span className="inline-flex items-center px-2.5 py-1 bg-forest/10 text-forest text-xs font-sans font-semibold rounded-sm">
                Coming Soon
              </span>
            </div>
            <p className="font-sans text-sm text-gray-500">
              Templates, toolkits, and resources built for local business owners.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Local Business SEO Playbook',
                description: 'A step-by-step guide to ranking in Google Maps and local search results — no agency required.',
                tag: 'Guide',
                price: '$29',
              },
              {
                title: 'AI Prompt Library for Small Business',
                description: '100+ tested prompts for marketing copy, social media, emails, and customer service automation.',
                tag: 'Toolkit',
                price: '$19',
              },
              {
                title: 'Website Content Starter Pack',
                description: 'Fill-in-the-blank copy templates for your homepage, about page, and services page.',
                tag: 'Templates',
                price: '$39',
              },
            ].map(({ title, description, tag, price }) => (
              <div key={title} className="border border-dashed border-gray-200 rounded-sm p-6 bg-gray-50/50 relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <span className="font-sans text-xs font-semibold text-gray-400 bg-gray-200 px-2 py-0.5 rounded-sm">
                    {tag}
                  </span>
                </div>
                <div className="w-10 h-10 bg-forest/10 rounded-sm flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg text-nearblack mb-2">{title}</h3>
                <p className="font-sans text-sm text-gray-500 leading-relaxed mb-4">{description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-bold text-forest">{price}</span>
                  <span className="font-sans text-xs text-gray-400 italic">Coming soon</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Merch Section */}
      <section className="py-20 bg-cream border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="font-serif text-2xl sm:text-3xl text-nearblack">Merch</h2>
              <span className="inline-flex items-center px-2.5 py-1 bg-nearblack/10 text-nearblack text-xs font-sans font-semibold rounded-sm">
                Coming Soon
              </span>
            </div>
            <p className="font-sans text-sm text-gray-500">
              Clearridge-branded goods for the business owner who appreciates quality.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Classic Ridge Tee', type: 'Apparel', color: 'Forest Green / White' },
              { title: 'Clearridge Mug', type: 'Drinkware', color: 'Forest Green' },
              { title: 'Canvas Tote', type: 'Accessories', color: 'Natural / Forest' },
              { title: 'Enamel Ridge Pin', type: 'Accessories', color: 'Forest / Gold' },
            ].map(({ title, type, color }) => (
              <div key={title} className="bg-white border border-gray-200 rounded-sm overflow-hidden">
                <div className="aspect-square bg-gradient-to-br from-forest/10 to-forest-dark/20 flex items-center justify-center">
                  <svg className="w-12 h-12 text-forest/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="p-4">
                  <p className="font-sans text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{type}</p>
                  <p className="font-serif text-base text-nearblack">{title}</p>
                  <p className="font-sans text-xs text-gray-400 mt-1">{color}</p>
                  <p className="font-sans text-xs text-gray-400 italic mt-3">Coming soon</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notify CTA */}
      <section className="py-20 bg-forest">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl text-white mb-4">
            Be the first to know.
          </h2>
          <p className="font-sans text-base text-white/70 mb-8 leading-relaxed">
            Drop your email and we&apos;ll notify you the moment products go live. No spam — just one email when the shop opens.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="you@yourbusiness.com"
              className="flex-1 px-4 py-3 rounded-sm text-nearblack font-sans text-sm focus:outline-none focus:ring-2 focus:ring-white/40"
            />
            <button className="btn-white flex-shrink-0">
              Notify Me
            </button>
          </div>
          <p className="font-sans text-xs text-white/40 mt-3">
            Or just{' '}
            <Link href="/contact" className="underline hover:text-white/70 transition-colors">
              reach out directly
            </Link>
            {' '}— we always respond.
          </p>
        </div>
      </section>
    </>
  )
}
