import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Clearridge Digital terms of service.',
}

export default function TermsPage() {
  return (
    <section className="pt-32 pb-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl text-nearblack mb-3">Terms of Service</h1>
        <p className="font-sans text-sm text-gray-500 mb-10">Last updated: January 1, 2025</p>
        <div className="space-y-8 font-sans text-sm text-gray-600 leading-relaxed">
          <div>
            <h2 className="font-serif text-xl text-nearblack mb-3">Services</h2>
            <p>Clearridge Digital LLC (&ldquo;Clearridge&rdquo;) provides web design, development, AI consulting, SEO, and related digital services. All services are subject to a written agreement or proposal agreed upon by both parties prior to commencement of work.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-nearblack mb-3">Payment</h2>
            <p>Payment terms are specified in individual project proposals. Monthly services are billed monthly with no long-term contract. One-time services require a deposit before work begins, with the remainder due on delivery unless otherwise agreed.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-nearblack mb-3">Intellectual Property</h2>
            <p>Upon full payment, clients receive full ownership of custom website designs and code created for their project. Clearridge retains the right to display work in our portfolio unless otherwise requested in writing.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-nearblack mb-3">Limitation of Liability</h2>
            <p>Clearridge Digital&apos;s liability for any claims related to our services is limited to the amount paid for the specific service giving rise to the claim. We are not liable for indirect, incidental, or consequential damages.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-nearblack mb-3">Contact</h2>
            <p>Questions? Email <a href="mailto:malachi@clearridgedigital.com" className="text-forest hover:underline">malachi@clearridgedigital.com</a>.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
