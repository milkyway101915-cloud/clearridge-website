import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(req: NextRequest) {
  try {
    const { name, email } = await req.json()

    if (!name || !email) {
      return NextResponse.json({ error: 'Missing name or email' }, { status: 400 })
    }

    if (!process.env.RESEND_API_KEY) {
      console.log('📬 Chat lead captured (no RESEND_API_KEY):', { name, email })
      return NextResponse.json({ success: true })
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: 'Clearridge Chat Widget <noreply@clearridgedigital.com>',
      to: 'malachi@clearridgedigital.com',
      subject: `New chat lead: ${name}`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 500px; padding: 24px; background: #f9fafb; border-radius: 4px;">
          <h2 style="font-family: Georgia, serif; color: #1a1a1a; margin-bottom: 16px;">New Chat Lead</h2>
          <p style="color: #4b5563; font-size: 14px; margin-bottom: 8px;">
            <strong>Name:</strong> ${name}
          </p>
          <p style="color: #4b5563; font-size: 14px; margin-bottom: 8px;">
            <strong>Email:</strong> <a href="mailto:${email}" style="color: #2D4A3E;">${email}</a>
          </p>
          <p style="color: #6b7280; font-size: 13px; margin-top: 16px;">
            This lead was captured via the Clearridge website chat widget.
          </p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Lead capture error:', error)
    return NextResponse.json({ success: true }) // Fail silently on client
  }
}
