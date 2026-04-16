import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ChatWidget from '@/components/ChatWidget'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Clearridge Digital — AI-Powered Websites for Local Businesses',
    template: '%s | Clearridge Digital',
  },
  description:
    'Clearridge Digital builds websites and AI systems for local businesses in Owings Mills, MD and beyond. No jargon, no runaround — just results.',
  keywords: [
    'web design Owings Mills',
    'AI website Maryland',
    'local business website',
    'digital agency Maryland',
    'SEO Owings Mills',
  ],
  authors: [{ name: 'Clearridge Digital' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://clearridgedigital.com',
    siteName: 'Clearridge Digital',
    title: 'Clearridge Digital — AI-Powered Websites for Local Businesses',
    description:
      'Clearridge Digital builds websites and AI systems for local businesses in Owings Mills, MD and beyond.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clearridge Digital',
    description: 'AI-powered websites for local businesses in Maryland.',
  },
  metadataBase: new URL('https://clearridgedigital.com'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
        <Analytics />
      </body>
    </html>
  )
}
