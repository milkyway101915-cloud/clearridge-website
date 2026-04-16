'use client'

import { useEffect } from 'react'

export default function CalendlyEmbed() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL

  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.head.appendChild(script)
    return () => {
      document.head.removeChild(script)
    }
  }, [])

  if (!calendlyUrl) {
    return (
      <div className="w-full h-64 bg-white border border-dashed border-gray-300 rounded-sm flex flex-col items-center justify-center text-center px-6">
        <div className="w-12 h-12 bg-forest/10 rounded-full flex items-center justify-center mb-4">
          <svg className="w-6 h-6 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="font-serif text-lg text-nearblack mb-2">Calendly Booking</p>
        <p className="font-sans text-sm text-gray-500 max-w-sm">
          Set <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">NEXT_PUBLIC_CALENDLY_URL</code> in your{' '}
          <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">.env.local</code> to enable live scheduling.
        </p>
        <p className="font-sans text-xs text-gray-400 mt-2">
          Example: https://calendly.com/your-username/discovery-call
        </p>
      </div>
    )
  }

  return (
    <div
      className="calendly-inline-widget w-full rounded-sm overflow-hidden shadow-sm"
      data-url={calendlyUrl}
      style={{ minWidth: '320px', height: '700px' }}
    />
  )
}
