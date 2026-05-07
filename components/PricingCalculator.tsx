'use client'

import { useState } from 'react'
import Link from 'next/link'
import clsx from 'clsx'

// ── One-Time Services ────────────────────────────────────────────────
type OneTimeItem = {
  id: string
  label: string
  description: string
  price: number
  type: 'toggle' | 'quantity'
}

const ONE_TIME: OneTimeItem[] = [
  {
    id: 'starter',
    label: 'Starter Website',
    description: '4 pages — perfect for new businesses getting online fast. Includes home, about, services, and contact.',
    price: 700,
    type: 'toggle',
  },
  {
    id: 'professional',
    label: 'Professional Website',
    description: '8 pages — ideal for growing businesses that need more room to tell their story and convert visitors.',
    price: 1200,
    type: 'toggle',
  },
  {
    id: 'premium',
    label: 'Premium Website',
    description: '10+ pages — a full-featured flagship site built to dominate your local market online.',
    price: 2000,
    type: 'toggle',
  },
  {
    id: 'extra-pages',
    label: 'Additional Pages',
    description: 'Need more than your package includes? Add as many pages as you need at $150 each.',
    price: 150,
    type: 'quantity',
  },
  {
    id: 'chatbot',
    label: 'AI Chatbot Setup',
    description: 'A 24/7 assistant trained on your business — answers questions, captures leads, and frees up your time around the clock.',
    price: 250,
    type: 'toggle',
  },
  {
    id: 'course',
    label: 'Digital Course — AI for Local Business',
    description: 'Video lessons and downloadable PDF guides showing you exactly how to use AI to save time, cut costs, and grow faster. No tech background needed.',
    price: 197,
    type: 'toggle',
  },
]

// ── Monthly Recurring Services ───────────────────────────────────────
type Tier = { label: string; price: number; description: string }
type RecurringService = {
  id: string
  label: string
  description: string
  tiers: Tier[]
  flat?: boolean
}

const RECURRING: RecurringService[] = [
  {
    id: 'hosting',
    label: 'Hosting & Maintenance',
    description: 'Your site stays fast, secure, and online — we handle the backend so you never have to think about it.',
    tiers: [
      {
        label: 'Basic',
        price: 75,
        description: 'Managed hosting, SSL certificate, monthly security updates, and uptime monitoring. Everything you need to stay online.',
      },
      {
        label: 'Growth',
        price: 150,
        description: 'Everything in Basic plus monthly performance checks, core software updates, and priority response time when something needs fixing.',
      },
      {
        label: 'Pro',
        price: 300,
        description: 'Everything in Growth plus weekly backups, advanced security monitoring, same-day response time, and a monthly site health report.',
      },
    ],
  },
  {
    id: 'seo',
    label: 'Local SEO',
    description: 'Show up when your neighbors search for what you do. The longer you invest in SEO, the harder it works.',
    tiers: [
      {
        label: 'Starter',
        price: 300,
        description: 'Google Business Profile optimization, on-page SEO fixes, local keyword targeting, and monthly reporting. Gets your foundation right.',
      },
      {
        label: 'Growth',
        price: 500,
        description: 'Everything in Starter plus content creation, backlink building, competitor analysis, and technical SEO audits. This is the tier that compounds.',
      },
    ],
  },
  {
    id: 'social-content',
    label: 'Social Media — Content Only',
    description: 'We create all the content. You post it. Graphics, captions, hashtags, and a monthly calendar — ready to go.',
    tiers: [
      {
        label: '1 Platform',
        price: 150,
        description: 'Full content creation for one platform — graphics, captions, and a monthly calendar. Everything optimized for that platform\'s algorithm.',
      },
      {
        label: '2 Platforms',
        price: 280,
        description: 'Content creation for two platforms, each tailored to how that platform works. What wins on Instagram isn\'t what wins on Facebook.',
      },
      {
        label: '3 Platforms',
        price: 400,
        description: 'Three platforms, all content handled. You review, approve, and post. We do everything else.',
      },
    ],
  },
  {
    id: 'social-managed',
    label: 'Social Media — Full Management',
    description: 'We run your social media completely. Content, posting, engagement, and monthly reporting — all handled.',
    tiers: [
      {
        label: '1 Platform',
        price: 300,
        description: 'Full management of one platform — content creation, posting on schedule, responding to comments and DMs, and monthly performance reporting.',
      },
      {
        label: '2 Platforms',
        price: 550,
        description: 'Two platforms, fully handled. Consistent brand voice, consistent posting, consistent engagement. You stay focused on your business.',
      },
      {
        label: '3 Platforms',
        price: 750,
        description: 'Three platforms running on autopilot. We create, post, engage, and report — every month, every platform.',
      },
    ],
  },
  {
    id: 'social-extra',
    label: 'Additional Platform (Social)',
    description: 'Already on a social plan and need to add another platform? Pick the tier that matches your plan.',
    flat: true,
    tiers: [
      {
        label: 'Content Only +',
        price: 100,
        description: 'Add one more platform to your Content Only plan at $100/mo per platform. We create everything — you post it.',
      },
      {
        label: 'Full Management +',
        price: 200,
        description: 'Add one more platform to your Full Management plan at $200/mo per platform. We create, post, and engage — fully handled.',
      },
    ],
  },
  {
    id: 'strategy',
    label: 'Strategy Calls',
    description: 'One focused hour every month with Malachi — reviewing what\'s working, what\'s not, and what moves to make next.',
    flat: true,
    tiers: [
      {
        label: 'Monthly',
        price: 150,
        description: 'A 1-on-1 call every month with Malachi. No generic advice — everything specific to your business, your market, and your goals.',
      },
    ],
  },
  {
    id: 'saas',
    label: 'SaaS License',
    description: 'Early access to Clearridge-built tools and dashboards built specifically for local businesses.',
    flat: true,
    tiers: [
      {
        label: 'Founding Member',
        price: 49,
        description: 'Get first access to proprietary tools as we build them. Founding members lock in this rate permanently as the toolkit expands.',
      },
    ],
  },
]

export default function PricingCalculator() {
  const [selectedOne, setSelectedOne] = useState<Set<string>>(new Set())
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [selectedRecurring, setSelectedRecurring] = useState<Record<string, number | null>>({})
  const [expandedTier, setExpandedTier] = useState<string | null>(null)

  const toggleOne = (id: string) => {
    setSelectedOne((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const setQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) + delta),
    }))
  }

  const setTier = (id: string, tierIdx: number) => {
    setSelectedRecurring((prev) => ({
      ...prev,
      [id]: prev[id] === tierIdx ? null : tierIdx,
    }))
  }

  const oneTimeTotal = ONE_TIME.reduce((sum, item) => {
    if (item.type === 'toggle' && selectedOne.has(item.id)) return sum + item.price
    if (item.type === 'quantity') return sum + item.price * (quantities[item.id] ?? 0)
    return sum
  }, 0)

  const recurringSelectedCount = Object.values(selectedRecurring).filter((v) => v !== null).length
  const recurringRaw = RECURRING.reduce((sum, svc) => {
    const tierIdx = selectedRecurring[svc.id]
    if (tierIdx == null) return sum
    return sum + svc.tiers[tierIdx].price
  }, 0)

  const bundleDiscount = recurringSelectedCount >= 3
  const recurringTotal = bundleDiscount ? Math.round(recurringRaw * 0.9) : recurringRaw

  return (
    <div className="space-y-12">

      {/* ── One-Time Services ── */}
      <section>
        <div className="mb-6">
          <h3 className="font-serif text-2xl text-nearblack mb-1">One-Time Services</h3>
          <p className="font-sans text-sm text-gray-500">Select any combination — mix and match to build your project.</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {ONE_TIME.map((item) => {
            const isToggle = item.type === 'toggle'
            const active = isToggle ? selectedOne.has(item.id) : (quantities[item.id] ?? 0) > 0

            return (
              <div
                key={item.id}
                className={clsx(
                  'border rounded-sm p-4 transition-all duration-150 select-none',
                  isToggle && 'cursor-pointer',
                  active
                    ? 'border-forest bg-forest/5 shadow-sm'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                )}
                onClick={() => isToggle && toggleOne(item.id)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {isToggle && (
                      <div
                        className={clsx(
                          'mt-0.5 w-5 h-5 flex-shrink-0 rounded-sm border-2 flex items-center justify-center transition-colors',
                          active ? 'bg-forest border-forest' : 'border-gray-300'
                        )}
                      >
                        {active && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className={clsx('font-sans text-sm font-semibold', active ? 'text-forest' : 'text-nearblack')}>
                        {item.label}
                      </p>
                      <p className="font-sans text-xs text-gray-500 mt-0.5 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={clsx('font-serif font-bold text-base', active ? 'text-forest' : 'text-nearblack')}>
                      ${item.price.toLocaleString()}
                    </p>
                    {item.type === 'quantity' && <p className="font-sans text-xs text-gray-400">each</p>}
                  </div>
                </div>

                {item.type === 'quantity' && (
                  <div className="mt-3 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                    <span className="font-sans text-xs text-gray-600">Quantity:</span>
                    <button
                      onClick={() => setQty(item.id, -1)}
                      className="w-6 h-6 rounded-sm border border-gray-300 flex items-center justify-center text-gray-600 hover:border-forest hover:text-forest transition-colors text-sm"
                    >
                      −
                    </button>
                    <span className="font-sans text-sm font-semibold text-nearblack w-4 text-center">
                      {quantities[item.id] ?? 0}
                    </span>
                    <button
                      onClick={() => setQty(item.id, 1)}
                      className="w-6 h-6 rounded-sm border border-gray-300 flex items-center justify-center text-gray-600 hover:border-forest hover:text-forest transition-colors text-sm"
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className={clsx(
          'mt-5 flex items-center justify-between px-5 py-4 bg-nearblack text-white rounded-sm transition-opacity',
          oneTimeTotal === 0 ? 'opacity-40' : 'opacity-100'
        )}>
          <span className="font-sans text-sm font-medium">One-Time Project Total</span>
          <span className="font-serif text-2xl font-bold">${oneTimeTotal.toLocaleString()}</span>
        </div>
      </section>

      {/* ── Monthly Recurring Services ── */}
      <section>
        <div className="mb-6">
          <h3 className="font-serif text-2xl text-nearblack mb-1">Monthly Recurring Services</h3>
          <p className="font-sans text-sm text-gray-500">
            Select a tier for each service you want. Bundle 3+ services and save 10%.
          </p>
        </div>

        <div className="space-y-4">
          {RECURRING.map((svc) => {
            const selectedTierIdx = selectedRecurring[svc.id] ?? null

            return (
              <div key={svc.id} className="border border-gray-200 rounded-sm p-4 bg-white">
                <div className="mb-1">
                  <p className="font-sans text-sm font-semibold text-nearblack">{svc.label}</p>
                  <p className="font-sans text-xs text-gray-500 mt-0.5 mb-3">{svc.description}</p>
                </div>
                <div className="flex flex-col gap-2">
                  {svc.tiers.map((tier, idx) => {
                    const active = selectedTierIdx === idx
                    const isExpanded = expandedTier === `${svc.id}-${idx}`

                    return (
                      <div
                        key={tier.label}
                        className={clsx(
                          'border rounded-sm transition-all duration-150',
                          active ? 'border-forest bg-forest/5' : 'border-gray-200'
                        )}
                      >
                        <div className="flex items-center justify-between gap-2 p-3">
                          <button
                            onClick={() => setTier(svc.id, idx)}
                            className={clsx(
                              'flex items-center gap-2 flex-1 text-left',
                            )}
                          >
                            <div className={clsx(
                              'w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors',
                              active ? 'border-forest bg-forest' : 'border-gray-300'
                            )}>
                              {active && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </div>
                            <span className={clsx(
                              'font-sans text-sm font-semibold',
                              active ? 'text-forest' : 'text-nearblack'
                            )}>
                              {tier.label} — ${tier.price}/mo
                            </span>
                          </button>
                          <button
                            onClick={() => setExpandedTier(isExpanded ? null : `${svc.id}-${idx}`)}
                            className="font-sans text-xs text-gray-400 hover:text-forest transition-colors flex-shrink-0 underline underline-offset-2"
                          >
                            {isExpanded ? 'less' : "what's included"}
                          </button>
                        </div>
                        {isExpanded && (
                          <div className="px-3 pb-3">
                            <p className="font-sans text-xs text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                              {tier.description}
                            </p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {bundleDiscount && (
          <div className="mt-4 flex items-center gap-3 px-4 py-3 bg-green-50 border border-green-200 rounded-sm">
            <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="font-sans text-sm text-green-800">
              <span className="font-semibold">Bundle discount applied!</span> You&apos;re saving ${Math.round(recurringRaw * 0.1).toLocaleString()}/mo by choosing 3+ monthly services.
            </p>
          </div>
        )}

        <div className={clsx(
          'mt-4 rounded-sm overflow-hidden transition-opacity',
          recurringTotal === 0 ? 'opacity-40' : 'opacity-100'
        )}>
          <div className="flex items-center justify-between px-5 py-4 bg-forest text-white">
            <div>
              <span className="font-sans text-sm font-medium block">Monthly Recurring Total</span>
              {bundleDiscount && (
                <span className="font-sans text-xs text-white/70">
                  10% bundle discount included (was ${recurringRaw.toLocaleString()}/mo)
                </span>
              )}
            </div>
            <span className="font-serif text-2xl font-bold">
              ${recurringTotal.toLocaleString()}
              <span className="text-base font-sans font-normal">/mo</span>
            </span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="text-center pt-4 pb-2">
        <p className="font-sans text-sm text-gray-500 mb-4">
          Ready to move forward? We&apos;ll send you a detailed proposal based on your selections.
        </p>
        <Link href="/contact" className="btn-primary text-base px-10 py-4">
          Get Your Custom Quote
        </Link>
      </div>
    </div>
  )
}
