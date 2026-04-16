import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import CalendlyEmbed from '@/components/CalendlyEmbed'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Clearridge Digital. Send us a message or book a free 30-minute discovery call to discuss your website and AI needs.',
}

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'malachi@clearridgedigital.com',
    href: 'mailto:malachi@clearridgedigital.com',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Location',
    value: 'Owings Mills, MD',
    href: null,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Response Time',
    value: 'Within 1 business day',
    href: null,
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-cream border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-4">
              Get In Touch
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-nearblack leading-tight mb-5">
              Let&apos;s talk about your business.
            </h1>
            <p className="font-sans text-lg text-gray-600 leading-relaxed">
              Whether you have a specific project in mind or just want to explore what&apos;s possible, we&apos;d love to hear from you. Fill out the form below or book a time that works for you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Sidebar */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-2xl text-nearblack mb-5">Contact Info</h2>
                <div className="space-y-5">
                  {contactInfo.map(({ icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-forest/10 text-forest rounded-sm flex items-center justify-center flex-shrink-0">
                        {icon}
                      </div>
                      <div>
                        <p className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">
                          {label}
                        </p>
                        {href ? (
                          <a href={href} className="font-sans text-sm text-nearblack hover:text-forest transition-colors">
                            {value}
                          </a>
                        ) : (
                          <p className="font-sans text-sm text-nearblack">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-forest/5 border border-forest/20 rounded-sm p-5">
                <h3 className="font-serif text-lg text-nearblack mb-2">Free Discovery Call</h3>
                <p className="font-sans text-sm text-gray-600 leading-relaxed mb-4">
                  Prefer to talk? Book a free 30-minute call using the scheduler below. No pitch, just an honest conversation.
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="font-sans text-xs text-gray-500">Calendar availability updated in real time</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-gray-200 rounded-sm p-8 shadow-sm">
                <h2 className="font-serif text-2xl text-nearblack mb-6">Send a Message</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calendly Embed */}
      <section className="py-20 bg-cream border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="font-sans text-sm font-semibold text-forest uppercase tracking-widest mb-3">
              Book Directly
            </p>
            <h2 className="font-serif text-3xl text-nearblack mb-4">
              Schedule a Free Discovery Call
            </h2>
            <p className="font-sans text-base text-gray-500 leading-relaxed max-w-xl mx-auto">
              Pick a time that works for you. The 30-minute call is completely free and zero-pressure.
            </p>
          </div>
          <CalendlyEmbed />
        </div>
      </section>
    </>
  )
}
