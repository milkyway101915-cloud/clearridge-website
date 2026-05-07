import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Clearridge Digital — AI-Powered Websites for Local Businesses',
  description:
    'Clearridge Digital builds websites and AI systems for local businesses in Maryland. No jargon, no runaround — just results that grow your business.',
}

const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Website Design & Development',
    description:
      'Custom-built sites that look sharp on every device, load fast, and are designed to convert visitors into customers.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
      </svg>
    ),
    title: 'Social Media Management',
    description:
      'From content creation to full account management — we keep your social presence active, consistent, and growing every month.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: 'Local SEO',
    description:
      'Show up when your neighbors search for what you do. We optimize your site to dominate local search results.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'AI Chatbots',
    description:
      'A 24/7 assistant trained on your business — answers questions, captures leads, and frees up your time around the clock.',
  },
]

const process = [
  {
    num: '01',
    title: 'Discovery Call',
    body: 'We learn your goals, your customers, and what success looks like. No jargon, no templates — just a real conversation.',
  },
  {
    num: '02',
    title: 'Custom Proposal',
    body: 'You receive a clear, itemized plan with timeline and pricing. No vague estimates, no hidden fees.',
  },
  {
    num: '03',
    title: 'Build & Launch',
    body: "We build, you review, we refine. Your site goes live only when you're completely satisfied.",
  },
  {
    num: '04',
    title: 'Grow Together',
    body: 'Ongoing SEO, social media, and strategy support to make sure your investment keeps compounding.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=80"
            alt="Dense forest canopy with light filtering through"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-nearblack/80 via-forest-dark/70 to-nearblack/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="font-sans text-xs text-white/80 tracking-wide">
                Owings Mills, MD — Serving Maryland Businesses
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.08] mb-8">
              Your Business,
              <br />
              <span className="text-sage">Elevated.</span>
            </h1>

            <p className="font-sans text-lg sm:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl">
              Clearridge Digital builds websites, manages social media, and handles your digital presence — so you can focus on running your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-white text-base px-8 py-4">
                Book a Free Discovery Call
              </Link>
              <Link href="/services" className="btn-outline border-white text-white hover:bg-white hover:text-forest text-base px-8 py-4">
                View Services & Pricing
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap gap-8">
              {[
                { stat: 'Maryland', label: 'Built & Based Here' },
                { stat: '24hr', label: 'Response Time' },
                { stat: 'No', label: 'Long-Term Contracts' },
              ].map(({ stat, label }) => (
                <div key={label}>
                  <p className="font-serif text-3xl font-bold text-white">{stat}</p>
                  <p className="font-sans text-sm text-white/60 mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <svg className="w-6 h-6 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ──────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-3">
              What We Do
            </p>
            <h2 className="section-heading mb-5">
              Digital services built for the real world.
            </h2>
            <p className="prose-brand">
              We keep it focused because focus gets results. No fluff, no feature overload — every service we offer is proven to move the needle for local businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(({ icon, title, description }) => (
              <div key={title} className="group card hover:border-forest/30">
                <div className="w-11 h-11 rounded-sm bg-forest/10 text-forest flex items-center justify-center mb-5 group-hover:bg-forest group-hover:text-white transition-colors duration-200">
                  {icon}
                </div>
                <h3 className="font-serif text-lg text-nearblack mb-2">{title}</h3>
                <p className="font-sans text-sm text-gray-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/services" className="btn-outline">
              See Full Pricing →
            </Link>
          </div>
        </div>
      </section>

      {/* ── MISSION ──────────────────────────────────────────────── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1920&q=80"
            alt="Misty forest path in early morning"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-forest-dark/85" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-sans text-sm font-semibold text-sage uppercase tracking-widest mb-5">
            Our Mission
          </p>
          <blockquote className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-8">
            &ldquo;Every local business deserves a professional digital presence — not just the ones with big budgets.&rdquo;
          </blockquote>
          <p className="font-sans text-base text-white/70 leading-relaxed max-w-2xl mx-auto mb-10">
            We started Clearridge because we were tired of watching great local businesses get priced out of good digital work. We do the same quality work as the big agencies — at prices that make sense for Main Street.
          </p>
          <Link href="/about" className="btn-white">
            Our Story →
          </Link>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────── */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-3">
              The Process
            </p>
            <h2 className="section-heading mb-4">Simple from start to finish.</h2>
            <p className="prose-brand">
              We&apos;ve stripped out everything that doesn&apos;t serve you. Here&apos;s exactly how working with Clearridge looks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map(({ num, title, body }) => (
              <div key={num} className="relative">
                <span className="font-serif text-5xl font-bold text-forest/15 leading-none">{num}</span>
                <div className="mt-3">
                  <h3 className="font-serif text-xl text-nearblack mb-2">{title}</h3>
                  <p className="font-sans text-sm text-gray-600 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FIRST CLIENT CTA ──────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-forest/5 border border-forest/20 rounded-sm p-12 text-center">
            <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-4">
              Now Taking New Clients
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-nearblack mb-5">
              Be one of our first clients in Maryland.
            </h2>
            <p className="font-sans text-base text-gray-600 leading-relaxed max-w-2xl mx-auto mb-8">
              We&apos;re actively working with local businesses in the Owings Mills area and beyond. If you want a team that&apos;s hungry, fast, and personally invested in your results — let&apos;s talk. No pitch, no pressure, just an honest conversation about what your business actually needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary text-base px-9 py-4">
                Book a Free Discovery Call
              </Link>
              <Link href="/services" className="btn-outline text-base px-9 py-4">
                View Pricing First
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ──────────────────────────────────────────── */}
      <section className="py-24 bg-nearblack relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1511497584788-876760111969?w=1920&q=40"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl text-white mb-6">
            Ready to grow?
          </h2>
          <p className="font-sans text-base text-gray-400 leading-relaxed mb-10 max-w-lg mx-auto">
            Book a free 30-minute discovery call. We&apos;ll listen first, then tell you honestly what would make the biggest difference for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-white text-base px-9 py-4">
              Book a Free Discovery Call
            </Link>
            <Link href="/services" className="btn-outline border-white/30 text-white/80 hover:border-white hover:text-white hover:bg-transparent text-base px-9 py-4">
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}