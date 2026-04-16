'use client'

import { useState, useRef, useEffect } from 'react'
import clsx from 'clsx'

type Message = {
  role: 'user' | 'assistant'
  content: string
}

type LeadStage = 'chat' | 'capture' | 'done'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Hi there! I'm Ridge, Clearridge Digital's assistant. I can answer questions about our services, pricing, and how we help local businesses grow. What's on your mind?",
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [stage, setStage] = useState<LeadStage>('chat')
  const [leadName, setLeadName] = useState('')
  const [leadEmail, setLeadEmail] = useState('')
  const [leadSubmitting, setLeadSubmitting] = useState(false)
  const [messageCount, setMessageCount] = useState(0)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, open])

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    const newMessages: Message[] = [...messages, { role: 'user', content: userMsg }]
    setMessages(newMessages)
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      })
      const data = await res.json()
      setMessages([...newMessages, { role: 'assistant', content: data.content }])
      const newCount = messageCount + 1
      setMessageCount(newCount)
      if (newCount >= 3 && stage === 'chat') {
        setStage('capture')
      }
    } catch {
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: "I'm having trouble connecting right now. Please email malachi@clearridgedigital.com directly!",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleLeadSubmit = async () => {
    if (!leadName.trim() || !leadEmail.trim()) return
    setLeadSubmitting(true)
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: leadName, email: leadEmail }),
      })
    } catch {
      // silently fail — lead capture is best-effort
    } finally {
      setLeadSubmitting(false)
      setStage('done')
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Thanks, ${leadName}! I'll make sure Malachi follows up at ${leadEmail}. In the meantime, feel free to keep asking questions!`,
        },
      ])
    }
  }

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className={clsx(
          'fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-200',
          'bg-forest hover:bg-forest-light active:scale-95 focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2'
        )}
        aria-label="Open chat"
      >
        {open ? (
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        )}
        {!open && (
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white" />
        )}
      </button>

      {/* Chat panel */}
      <div
        className={clsx(
          'fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white rounded-sm shadow-2xl border border-gray-200 flex flex-col overflow-hidden transition-all duration-300',
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        )}
        style={{ maxHeight: '480px' }}
      >
        {/* Header */}
        <div className="bg-forest px-4 py-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <span className="font-serif text-white text-sm font-bold">R</span>
          </div>
          <div>
            <p className="font-sans font-semibold text-white text-sm">Ridge</p>
            <p className="font-sans text-xs text-white/70">Clearridge Digital Assistant</p>
          </div>
          <span className="ml-auto w-2 h-2 bg-green-400 rounded-full" />
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ maxHeight: '280px' }}>
          {messages.map((msg, i) => (
            <div
              key={i}
              className={clsx(
                'flex',
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              <div
                className={clsx(
                  'max-w-[80%] px-3.5 py-2.5 rounded-sm text-sm font-sans leading-relaxed',
                  msg.role === 'user'
                    ? 'bg-forest text-white'
                    : 'bg-gray-100 text-nearblack'
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 px-3.5 py-3 rounded-sm flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Lead capture card */}
        {stage === 'capture' && (
          <div className="mx-4 mb-3 p-3 bg-forest/5 border border-forest/20 rounded-sm">
            <p className="font-sans text-xs font-semibold text-forest mb-2">
              Want Malachi to follow up personally?
            </p>
            <input
              type="text"
              placeholder="Your name"
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              className="w-full mb-1.5 px-3 py-1.5 border border-gray-200 rounded-sm text-xs font-sans focus:outline-none focus:ring-1 focus:ring-forest"
            />
            <input
              type="email"
              placeholder="Your email"
              value={leadEmail}
              onChange={(e) => setLeadEmail(e.target.value)}
              className="w-full mb-2 px-3 py-1.5 border border-gray-200 rounded-sm text-xs font-sans focus:outline-none focus:ring-1 focus:ring-forest"
            />
            <div className="flex gap-2">
              <button
                onClick={handleLeadSubmit}
                disabled={leadSubmitting}
                className="flex-1 bg-forest text-white text-xs font-semibold py-1.5 rounded-sm hover:bg-forest-light transition-colors disabled:opacity-60"
              >
                {leadSubmitting ? 'Saving...' : 'Yes, follow up'}
              </button>
              <button
                onClick={() => setStage('chat')}
                className="text-xs text-gray-500 hover:text-gray-700 transition-colors px-2"
              >
                Skip
              </button>
            </div>
          </div>
        )}

        {/* Input bar */}
        <div className="px-3 py-3 border-t border-gray-100 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask about our services..."
            className="flex-1 px-3 py-2 text-sm font-sans border border-gray-200 rounded-sm focus:outline-none focus:ring-1 focus:ring-forest placeholder:text-gray-400"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="bg-forest text-white px-3 py-2 rounded-sm hover:bg-forest-light transition-colors disabled:opacity-50"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </>
  )
}
