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
    description: '4 pages — perfect for new businesses getting online',
    price: 700,
    type: 'toggle',
  },
  {
    id: 'professional',
    label: 'Professional Website',
    description: '8 pages — ideal for growing businesses',
    price: 1200,
    type: 'toggle',
  },
  {
    id: 'premium',
    label: 'Premium Website',
    description: '10+ pages — full-featured flagship site',
    price: 2000,
    type: 'toggle',
  },
  {
    id: 'extra-pages',
    label: 'Additional Pages',
    description: '$150 each — added to any website package',
    price: 150,
    type: 'quantity',
  },
  {
    id: 'chatbot',
    label: 'AI Chatbot Setup',
    description: 'Custom AI assistant trained on your business',
    price: 300,
    type: 'toggle',
  },
  {
    id: 'consulting',
    label: 'Full AI Consulting Package',
    description: 'Strategy, audit, and implementation roadmap',
    price: 500,
    type: 'toggle',
  },
]

// ── Monthly Recurring Services ───────────────────────────────────────
type Tier = { label: string; price: number }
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
    description: 'Managed hosting, security updates, and uptime monitoring',
    tiers: [
      { label: 'Basic', price: 75 },
      { label: 'Growth', price: 150 },
      { label: 'Pro', price: 300 },
    ],
  },
  {
    id: 'ai-retainer',
    label: 'AI Retainer',
    description: 'Ongoing AI optimization, chatbot tuning, and new automation builds',
    tiers: [
      { label: 'Starter', price: 200 },
      { label: 'Growth', price: 350 },
      { label: 'Pro', price: 500 },
    ],
  },
  {
    id: 'seo',
    label: 'SEO',
    description: 'Local and organic SEO — content, backlinks, and technical health',
    tiers: [
      { label: 'Starter', price: 300 },
      { label: 'Growth', price: 500 },
    ],
  },
  {
    id: 'social',
    label: 'Social Content',
    description: 'Branded social media content planned and scheduled monthly',
    tiers: [
      { label: 'Starter', price: 200 },
      { label: 'Growth', price: 300 },
      { label: 'Pro', price: 400 },
    ],
  },
  {
    id: 'strategy',
    label: 'Strategy Calls',
    description: 'Monthly 1-on-1 strategy session with Malachi',
    flat: true,
    tiers: [{ label: 'Monthly', price: 150 }],
  },
  {
    id: 'saas',
    label: 'SaaS License',
    description: 'Access to Clearridge proprietary tools and dashboards',
    flat: true,
    tiers: [{ label: 'Monthly', price: 49 }],
  },
]

export default function PricingCalculator() {
  // One-time state
  const [selectedOne, setSelectedOne] = useState<Set<string>>(new Set())
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  // Recurring state — null = not selected, number = tier index
  const [selectedRecurring, setSelectedRecurring] = useState<Record<string, number | null>>({})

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

  // Totals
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
                  'border rounded-sm p-4 transition-all duration-150 cursor-pointer select-none',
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

                {/* Quantity controls */}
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

        {/* One-time subtotal */}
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
                <div className="mb-3">
                  <p className="font-sans text-sm font-semibold text-nearblack">{svc.label}</p>
                  <p className="font-sans text-xs text-gray-500 mt-0.5">{svc.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {svc.tiers.map((tier, idx) => {
                    const active = selectedTierIdx === idx
                    return (
                      <button
                        key={tier.label}
                        onClick={() => setTier(svc.id, idx)}
                        className={clsx(
                          'px-4 py-2 rounded-sm border text-xs font-sans font-semibold transition-all duration-150',
                          active
                            ? 'bg-forest border-forest text-white shadow-sm'
                            : 'border-gray-200 text-gray-700 hover:border-forest hover:text-forest'
                        )}
                      >
                        {tier.label} — ${tier.price}/mo
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Bundle discount notice */}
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

        {/* Recurring subtotal */}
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
            <span className="font-serif text-2xl font-bold">${recurringTotal.toLocaleString()}<span className="text-base font-sans font-normal">/mo</span></span>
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
