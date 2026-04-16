import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(req: NextRequest) {
  try {
    const { name, email, business, message } = await req.json()

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      )
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    if (!process.env.RESEND_API_KEY) {
      // In dev without API key — log and succeed for testing
      console.log('📬 Contact form submission (no RESEND_API_KEY set):', {
        name,
        email,
        business,
        message,
      })
      return NextResponse.json({ success: true })
    }

    // Send notification to Malachi
    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: 'Clearridge Contact Form <noreply@clearridgedigital.com>',
      to: 'malachi@clearridgedigital.com',
      reply_to: email,
      subject: `New inquiry from ${name}${business ? ` — ${business}` : ''}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f7f4f0;">
          <div style="background: #2D4A3E; padding: 24px 32px; border-radius: 2px; margin-bottom: 24px;">
            <h1 style="color: white; font-size: 22px; margin: 0; font-family: Georgia, serif;">
              New Contact Form Submission
            </h1>
          </div>
          <div style="background: white; padding: 32px; border-radius: 2px; border: 1px solid #e5e7eb;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-family: Inter, sans-serif; font-size: 13px; color: #6b7280; width: 120px;">Name</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-family: Inter, sans-serif; font-size: 14px; color: #1a1a1a; font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-family: Inter, sans-serif; font-size: 13px; color: #6b7280;">Email</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-family: Inter, sans-serif; font-size: 14px; color: #1a1a1a;"><a href="mailto:${email}" style="color: #2D4A3E;">${email}</a></td>
              </tr>
              ${business ? `
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-family: Inter, sans-serif; font-size: 13px; color: #6b7280;">Business</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-family: Inter, sans-serif; font-size: 14px; color: #1a1a1a;">${business}</td>
              </tr>
              ` : ''}
              <tr>
                <td style="padding: 10px 0; font-family: Inter, sans-serif; font-size: 13px; color: #6b7280; vertical-align: top;">Message</td>
                <td style="padding: 10px 0; font-family: Inter, sans-serif; font-size: 14px; color: #1a1a1a; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</td>
              </tr>
            </table>
          </div>
          <p style="font-family: Inter, sans-serif; font-size: 12px; color: #9ca3af; text-align: center; margin-top: 20px;">
            Clearridge Digital — Owings Mills, MD
          </p>
        </div>
      `,
    })

    // Send auto-reply to the sender
    await resend.emails.send({
      from: 'Malachi at Clearridge <malachi@clearridgedigital.com>',
      to: email,
      subject: "Got your message — I'll be in touch soon",
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f7f4f0;">
          <div style="background: #2D4A3E; padding: 24px 32px; border-radius: 2px; margin-bottom: 24px;">
            <h1 style="color: white; font-size: 22px; margin: 0; font-family: Georgia, serif;">
              Clearridge Digital
            </h1>
          </div>
          <div style="background: white; padding: 32px; border-radius: 2px; border: 1px solid #e5e7eb;">
            <p style="font-family: Georgia, serif; font-size: 18px; color: #1a1a1a; margin-bottom: 16px;">Hi ${name},</p>
            <p style="font-family: Inter, sans-serif; font-size: 15px; color: #4b5563; line-height: 1.7; margin-bottom: 16px;">
              Thanks for reaching out. I received your message and will follow up within one business day.
            </p>
            <p style="font-family: Inter, sans-serif; font-size: 15px; color: #4b5563; line-height: 1.7; margin-bottom: 16px;">
              In the meantime, if you'd like to skip the back-and-forth and book a free 30-minute discovery call directly, you can do that here:
            </p>
            <p style="text-align: center; margin: 24px 0;">
              <a href="${process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://clearridgedigital.com/contact'}"
                 style="background: #2D4A3E; color: white; padding: 12px 28px; border-radius: 2px; text-decoration: none; font-family: Inter, sans-serif; font-size: 14px; font-weight: 600;">
                Book a Discovery Call
              </a>
            </p>
            <p style="font-family: Inter, sans-serif; font-size: 14px; color: #6b7280; margin-top: 24px;">
              Talk soon,<br>
              <strong style="color: #1a1a1a;">Malachi</strong><br>
              Clearridge Digital — Owings Mills, MD
            </p>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please email malachi@clearridgedigital.com directly.' },
      { status: 500 }
    )
  }
}
