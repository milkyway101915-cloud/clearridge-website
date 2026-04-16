import Stripe from 'stripe'

// Server-side Stripe client
// Initialize once and reuse across API routes
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
  typescript: true,
})

// Product price IDs — replace with your actual Stripe Price IDs after setup
export const STRIPE_PRICE_IDS = {
  // One-time
  starterWebsite: 'price_starter_website_placeholder',
  professionalWebsite: 'price_professional_website_placeholder',
  premiumWebsite: 'price_premium_website_placeholder',
  aiChatbot: 'price_ai_chatbot_placeholder',
  aiConsulting: 'price_ai_consulting_placeholder',

  // Monthly
  hostingBasic: 'price_hosting_basic_placeholder',
  hostingGrowth: 'price_hosting_growth_placeholder',
  hostingPro: 'price_hosting_pro_placeholder',
  aiRetainerStarter: 'price_ai_retainer_starter_placeholder',
  aiRetainerGrowth: 'price_ai_retainer_growth_placeholder',
  aiRetainerPro: 'price_ai_retainer_pro_placeholder',
  seoStarter: 'price_seo_starter_placeholder',
  seoGrowth: 'price_seo_growth_placeholder',
  socialStarter: 'price_social_starter_placeholder',
  socialGrowth: 'price_social_growth_placeholder',
  socialPro: 'price_social_pro_placeholder',
  strategyCalls: 'price_strategy_calls_placeholder',
  saasLicense: 'price_saas_license_placeholder',
} as const
