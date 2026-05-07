import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet Malachi and learn the story behind Clearridge Digital — a digital agency built to serve local businesses in Maryland.',
}

const values = [
  {
    title: 'Clarity',
    description:
      'No hidden fees, no confusing jargon, no vague timelines. Every conversation we have should leave you more informed, not less.',
  },
  {
    title: 'Elevation',
    description:
      "We don't do \"good enough.\" Every project should meaningfully raise the bar for your business — not just check a box.",
  },
  {
    title: 'Genuine Help',
    description:
      "We only recommend what you actually need. If a simpler solution will serve you better, that's what we'll suggest — even if it means less revenue for us.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-nearblack">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-sans text-sm font-semibold text-sage uppercase tracking-widest mb-4">
            About Clearridge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
            Built on the belief that local businesses deserve better.
          </h1>
          <p className="font-sans text-lg text-white/70 max-w-2xl leading-relaxed">
            We&apos;re not an agency with a roster of account managers and a 6-week onboarding process. We&apos;re one person who cares a lot — doing focused, high-quality work for businesses in Maryland.
          </p>
        </div>
      </section>

      {/* Malachi Bio */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-3">
            Founder & Lead Strategist
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-nearblack mb-8">
            Hi, I&apos;m Malachi.
          </h2>

          <div className="space-y-5 font-sans text-base text-gray-600 leading-relaxed">
            <p>
              I started Clearridge Digital because I kept seeing the same story play out: a local business owner with a real product or service, a real community, and real potential — stuck with a dated website, no online presence, and no idea where to start.
            </p>
            <p>
              The big agencies were too expensive and too impersonal. The cheap freelancers delivered cheap results. There was a gap, and I wanted to fill it.
            </p>
            <p>
              Clearridge is built on a simple idea: every local business in Maryland deserves access to professional web design, smart digital marketing, and the kind of AI tools that used to cost tens of thousands of dollars — delivered with transparency, real communication, and someone who&apos;s personally invested in your results.
            </p>
            <p>
              Based in Owings Mills, I work closely with every client myself. You won&apos;t get handed off to a junior team member or lost in a ticket queue. You get me — someone who answers fast, communicates clearly, and treats your business like it matters. Because it does.
            </p>
            <p>
              When I&apos;m not building websites or training AI systems, I&apos;m out on the trails or deep in a good book. That&apos;s where the Clearridge name comes from — the idea that clarity and elevation come from getting grounded first.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-10">
            <Link href="/contact" className="btn-primary">
              Book a Call with Malachi
            </Link>
            <Link href="/services" className="btn-outline">
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-3">
              Our Story
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-nearblack">
              Why Clearridge?
            </h2>
          </div>
          <div className="space-y-5 font-sans text-base text-gray-600 leading-relaxed">
            <p>
              The name comes from a simple image: standing at the ridge of a hill, where the view is clear in every direction and the path forward is obvious. That&apos;s what we try to create for every client — a clear vantage point on their digital presence and an obvious path to growth.
            </p>
            <p>
              We launched in Owings Mills, MD with a single mission: make excellent digital work accessible to local businesses. We&apos;re actively building our first client roster here in Maryland — which means every client we take on right now gets our full attention, our best work, and a team that&apos;s genuinely hungry to prove itself.
            </p>
            <p>
              We&apos;re not trying to be the biggest agency in the state. We&apos;re trying to be the most useful one to the businesses we work with — the kind of partner you call when something&apos;s broken, when you want an honest second opinion, or when you&apos;re ready to make a real move online.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-nearblack">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="font-sans text-sm font-semibold text-sage uppercase tracking-widest mb-3">
              What Drives Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(({ title, description }) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-sm p-8 hover:bg-white/10 transition-colors">
                <h3 className="font-serif text-2xl text-white mb-3">{title}</h3>
                <p className="font-sans text-sm text-white/60 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-forest/5 border border-forest/20 rounded-sm p-12 text-center">
            <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-4">
              Now Taking New Clients
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-nearblack mb-5">
              Let&apos;s work together.
            </h2>
            <p className="font-sans text-base text-gray-600 leading-relaxed max-w-xl mx-auto mb-8">
              We&apos;re actively looking for our first clients in Maryland. If you want someone who&apos;s hungry, fast, and personally invested in your results — book a free call. No pitch, no pressure. Just an honest conversation about what your business actually needs.
            </p>
            <Link href="/contact" className="btn-primary text-base px-10 py-4">
              Book a Free Discovery Call
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
