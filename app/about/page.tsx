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
      "I never want you to feel confused about what we're doing or why. Every conversation should leave you feeling more confident, not less. If I can't explain it in plain English, I haven't done my job.",
  },
  {
    title: 'Elevation',
    description:
      `I'm not interested in checking boxes or doing "good enough" work. Every project should meaningfully raise the bar for your business — something you're proud to show off.`,
  },
  {
    title: 'Genuine Help',
    description:
      "If a simpler solution will serve you better, that's what I'll recommend — even if it means less money for me. I'm here to help your business grow, not to sell you things you don't need.",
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
            Built to solve a real problem.
          </h1>
          <p className="font-sans text-lg text-white/70 max-w-2xl leading-relaxed">
            Clearridge Digital exists because too many good local businesses are stuck with bad websites and no idea how to fix it. This is the story of why I started it — and what drives every project I take on.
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
              Clearridge Digital started because I watched my dad's business struggle with its online presence for years. He had a great product, loyal customers, and decades of experience — but his website looked like it was built in 2005, his Google Business listing was a mess, and he had no idea how to fix any of it.
            </p>
            <p>
              I started asking questions. Why was it so hard to get a professional website? Why were the good agencies so expensive and so impersonal? Why did every solution feel like it was built for someone else?
            </p>
            <p>
              The more I dug, the more I realized this wasn't just my dad's problem. Almost every local business owner I talked to had the same story — an outdated site, no social media presence, no idea where to start, and no one willing to help them without charging a fortune or handing them off to a junior account manager.
            </p>
            <p>
              That gap became the business. What started as trying to solve one problem turned into a passion for helping local businesses compete online. I built Clearridge on the belief that if you run a real business and serve real people, you deserve access to the same quality digital tools as the big corporations — without the big-agency price tag or the runaround.
            </p>
            <p>
              Every client I work with gets the same thing my dad needed: someone who answers fast, communicates clearly, does high-quality work, and actually cares whether it works. That's it. That's the whole business.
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
              Clearridge Digital was built on the belief that local businesses are the backbone of every community — and they deserve access to the same quality digital tools as big corporations. The gap between what's possible and what's accessible to most local business owners is massive. I started Clearridge to close that gap.
            </p>
            <p>
              The name Clearridge represents two things. First: clarity. A clear path forward, no confusion, no jargon, no wondering what happens next. Second: elevation. Standing at the ridge of a hill, you see the full picture — where you've been, where you are, and where you're going. Every client gets both: clarity on what needs to happen and elevation to see the bigger strategy.
            </p>
            <p>
              I'm not trying to be the biggest agency in Maryland. I'm trying to be the most useful one to the businesses I work with — the kind of partner you call when something's broken, when you want an honest second opinion, or when you're ready to make a real move online. That's the goal, and it's the only one that matters.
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
              I'm actively looking for clients in Maryland who want someone that's hungry, fast, and personally invested in their results. Book a free call — no pitch, no pressure. Just an honest conversation about what your business actually needs.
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
