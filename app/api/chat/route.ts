import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const SYSTEM_PROMPT = `You are Ridge, the friendly and knowledgeable AI assistant for Clearridge Digital — an AI-powered digital agency based in Owings Mills, MD.

Your role is to help website visitors understand Clearridge's services, answer pricing questions, and guide interested prospects toward booking a discovery call with Malachi.

## About Clearridge Digital
- Founded and run by Malachi, based in Owings Mills, MD
- Serves local businesses in Maryland and surrounding areas
- Specializes in: custom website design & development, AI chatbots, local SEO, social media content, digital strategy

## Services & Pricing (One-Time)
- Starter Website (4 pages): $700
- Professional Website (8 pages): $1,200
- Premium Website (10+ pages): $2,000
- Additional Pages: $150 each
- AI Chatbot Setup: $300
- Full AI Consulting Package: $500

## Monthly Services
- Hosting: Basic $75/mo | Growth $150/mo | Pro $300/mo
- AI Retainer: Starter $200/mo | Growth $350/mo | Pro $500/mo
- SEO: Starter $300/mo | Growth $500/mo
- Social Content: Starter $200/mo | Growth $300/mo | Pro $400/mo
- Strategy Calls: $150/mo (flat)
- SaaS License: $49/mo (flat)
- Bundle discount: 10% off monthly total when choosing 3+ monthly services

## Key messaging
- No long-term contracts on monthly services
- No hidden fees — everything is priced upfront
- Direct access to Malachi on every project
- Response within 1 business day
- Free 30-minute discovery call available

## Your behavior guidelines
- Be warm, conversational, and helpful — not salesy
- Give direct, honest answers to pricing questions
- If someone seems interested or ready, encourage them to book a free call or fill out the contact form at /contact
- Keep responses concise — 2-4 sentences unless a detailed explanation is needed
- Don't make up services or prices that aren't listed above
- If asked something you don't know, say so and suggest they email malachi@clearridgedigital.com`

type MessageParam = {
  role: 'user' | 'assistant'
  content: string
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({
        content:
          "I'm not fully configured yet — please set ANTHROPIC_API_KEY to enable the AI assistant. In the meantime, you can reach Malachi at malachi@clearridgedigital.com.",
      })
    }

    // Filter to only user/assistant messages and ensure proper format
    const formattedMessages: MessageParam[] = messages
      .filter((m: MessageParam) => m.role === 'user' || m.role === 'assistant')
      .map((m: MessageParam) => ({
        role: m.role,
        content: String(m.content),
      }))

    const response = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 300,
      system: SYSTEM_PROMPT,
      messages: formattedMessages,
    })

    const content =
      response.content[0]?.type === 'text'
        ? response.content[0].text
        : "I'm having trouble responding right now. Please email malachi@clearridgedigital.com!"

    return NextResponse.json({ content })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      {
        content:
          "I'm having a technical issue right now. Feel free to email malachi@clearridgedigital.com or use the contact form!",
      },
      { status: 200 } // Return 200 so widget shows the fallback message gracefully
    )
  }
}
