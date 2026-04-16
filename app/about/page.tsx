import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet Malachi and learn the story behind Clearridge Digital — an AI-powered digital agency built to serve local businesses in Owings Mills, MD and beyond.',
}

const values = [
  {
    title: 'Clarity',
    description:
      'No hidden fees, no confusing jargon, no vague timelines. Every conversation we have should leave you more informed, not less.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: 'Elevation',
    description:
      'We don&apos;t do "good enough." Every project should meaningfully raise the bar for your business — not just check a box.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: 'Genuine Help',
    description:
      'We only recommend what you actually need. If a simpler solution will serve you better, that&apos;s what we&apos;ll suggest — even if it means less revenue for us.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=60"
            alt="Sunlight through forest trees"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-nearblack/85 via-nearblack/60 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-sans text-sm font-semibold text-sage uppercase tracking-widest mb-4">
            About Clearridge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6 max-w-2xl">
            Built on the belief that local businesses deserve better.
          </h1>
          <p className="font-sans text-lg text-white/70 max-w-xl leading-relaxed">
            We&apos;re a small agency that does focused, high-quality work — not a factory churning out templated sites.
          </p>
        </div>
      </section>

      {/* Malachi Bio */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Headshot */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-sm overflow-hidden bg-forest/10 relative">
                {/* Placeholder headshot */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-forest/20 to-forest-dark/30">
                  <div className="w-24 h-24 rounded-full bg-forest/30 flex items-center justify-center mb-4">
                    <svg className="w-12 h-12 text-forest/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <p className="font-sans text-sm text-forest/50 italic">Headshot coming soon</p>
                </div>
              </div>
              {/* Accent card */}
              <div className="absolute -bottom-6 -right-6 bg-forest text-white p-6 rounded-sm shadow-xl max-w-[200px] hidden lg:block">
                <p className="font-serif text-2xl font-bold mb-1">5+</p>
                <p className="font-sans text-xs text-white/80">Years in digital & AI strategy</p>
              </div>
            </div>

            {/* Bio text */}
            <div className="space-y-6">
              <div>
                <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-3">
                  Founder & Lead Strategist
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-nearblack mb-5">
                  Hi, I&apos;m Malachi.
                </h2>
              </div>

              <div className="space-y-4 font-sans text-base text-gray-600 leading-relaxed">
                <p>
                  I started Clearridge Digital because I kept seeing the same story play out: a local business owner with a real product or service, a real community, and real potential — stuck with a dated website, no online presence, and no idea where to start.
                </p>
                <p>
                  The big agencies were too expensive and too impersonal. The cheap freelancers delivered cheap results. There was a gap, and I wanted to fill it.
                </p>
                <p>
                  Clearridge is built on a simple idea: every local business in Maryland deserves access to professional web design and cutting-edge AI tools — delivered with transparency, care, and real communication. Based in Owings Mills, MD, I work closely with every client personally. You won&apos;t get handed off to a junior team member or lost in a ticket queue. You get me.
                </p>
                <p>
                  When I&apos;m not building websites or training AI systems, I&apos;m out on the trails or deep in a good book. That&apos;s where the Clearridge name comes from — the idea that clarity and elevation come from getting grounded first.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/contact" className="btn-primary">
                  Book a Call with Malachi
                </Link>
                <Link href="/services" className="btn-outline">
                  View Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-3">
              Our Story
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-nearblack">
              Why Clearridge?
            </h2>
          </div>
          <div className="prose prose-lg max-w-none">
            <div className="space-y-5 font-sans text-base text-gray-600 leading-relaxed">
              <p>
                The name comes from a simple image: standing at the ridge of a hill, where the view is clear in every direction and the path forward is obvious. That&apos;s what we try to create for every client — a clear vantage point on their digital presence and a obvious path to growth.
              </p>
              <p>
                We launched in Owings Mills, MD with a single mission: make excellent digital work accessible to local businesses. We&apos;ve since helped businesses across Maryland — from service contractors and retail shops to restaurants and professional services — get online with confidence and start growing through digital channels.
              </p>
              <p>
                The AI layer is what makes Clearridge genuinely different. We don&apos;t just build websites — we build digital systems. That means AI chatbots that capture leads at 2am, automated follow-ups, and tools that learn your business over time. It&apos;s the kind of technology that used to cost tens of thousands of dollars, now available for every Main Street business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-nearblack relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1511497584788-876760111969?w=1920&q=40"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="font-sans text-sm font-semibold text-sage uppercase tracking-widest mb-3">
              What Drives Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(({ title, description, icon }) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-sm p-8 hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 bg-forest/30 text-sage rounded-sm flex items-center justify-center mb-5">
                  {icon}
                </div>
                <h3 className="font-serif text-2xl text-white mb-3">{title}</h3>
                <p className="font-sans text-sm text-white/60 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-nearblack mb-5">
            Let&apos;s work together.
          </h2>
          <p className="font-sans text-base text-gray-500 leading-relaxed mb-8">
            Book a free discovery call and let&apos;s talk about what&apos;s possible for your business.
          </p>
          <Link href="/contact" className="btn-primary text-base px-10 py-4">
            Book a Free Discovery Call
          </Link>
        </div>
      </section>
    </>
  )
}
