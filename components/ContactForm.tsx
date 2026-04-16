'use client'

import { useState } from 'react'

type FormState = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm() {
  const [state, setState] = useState<FormState>('idle')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setState('loading')
    setError('')

    const form = e.currentTarget
    const formData = new FormData(form)
    const payload = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      business: formData.get('business') as string,
      message: formData.get('message') as string,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Something went wrong.')
      }

      setState('success')
      form.reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-sm p-8 text-center">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-xl text-nearblack mb-2">Message received!</h3>
        <p className="font-sans text-sm text-gray-600 mb-4">
          Thanks for reaching out. Malachi will follow up within one business day.
        </p>
        <button
          onClick={() => setState('idle')}
          className="font-sans text-sm text-forest hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block font-sans text-sm font-medium text-nearblack mb-1.5">
            Your Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Jane Smith"
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="email" className="block font-sans text-sm font-medium text-nearblack mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="jane@yourbusiness.com"
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label htmlFor="business" className="block font-sans text-sm font-medium text-nearblack mb-1.5">
          Business Name
        </label>
        <input
          id="business"
          name="business"
          type="text"
          placeholder="Your Business LLC"
          className="input-field"
        />
      </div>

      <div>
        <label htmlFor="message" className="block font-sans text-sm font-medium text-nearblack mb-1.5">
          How Can We Help? <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your business and what you're looking to accomplish..."
          className="input-field resize-none"
        />
      </div>

      {state === 'error' && error && (
        <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-sm">
          <p className="font-sans text-sm text-red-700">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={state === 'loading'}
        className="btn-primary w-full justify-center disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {state === 'loading' ? (
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Sending...
          </span>
        ) : (
          'Send Message'
        )}
      </button>

      <p className="font-sans text-xs text-gray-400 text-center">
        No spam, ever. Your information is only used to respond to your inquiry.
      </p>
    </form>
  )
}
