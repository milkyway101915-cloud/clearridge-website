import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Clearridge Digital privacy policy.',
}

export default function PrivacyPage() {
  return (
    <section className="pt-32 pb-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl text-nearblack mb-3">Privacy Policy</h1>
        <p className="font-sans text-sm text-gray-500 mb-10">Last updated: January 1, 2025</p>
        <div className="space-y-8 font-sans text-sm text-gray-600 leading-relaxed">
          <div>
            <h2 className="font-serif text-xl text-nearblack mb-3">Information We Collect</h2>
            <p>When you fill out a contact form or interact with our chat widget, we collect your name, email address, business name, and message content. This information is used solely to respond to your inquiry and improve our services.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-nearblack mb-3">How We Use Your Information</h2>
            <p>We use your information to respond to inquiries, deliver services you have requested, and occasionally send relevant updates about Clearridge Digital. We do not sell, rent, or share your information with third parties for marketing purposes.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-nearblack mb-3">Analytics</h2>
            <p>We use Vercel Analytics to understand how visitors interact with our website. This data is anonymized and aggregated. No personal information is shared with analytics providers.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-nearblack mb-3">Contact</h2>
            <p>Questions about this policy? Email <a href="mailto:malachi@clearridgedigital.com" className="text-forest hover:underline">malachi@clearridgedigital.com</a>.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
