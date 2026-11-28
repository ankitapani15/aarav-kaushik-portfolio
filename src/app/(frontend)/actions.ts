"use server"

import "server-only"

export type ContactState = {
  status: "idle" | "success" | "error"
  message: string
}

const initialState: ContactState = { status: "idle", message: "" }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const recentRequests = new Map<string, number>()

const clean = (value: FormDataEntryValue | null, maxLength: number) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : ""

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")

export async function sendContactEmail(
  _previousState: ContactState = initialState,
  formData: FormData,
): Promise<ContactState> {
  const name = clean(formData.get("name"), 80)
  const email = clean(formData.get("email"), 160).toLowerCase()
  const subject = clean(formData.get("subject"), 120)
  const message = clean(formData.get("message"), 3000)
  const website = clean(formData.get("website"), 120)

  if (website) {
    return { status: "success", message: "Thanks—your message is on its way." }
  }

  if (name.length < 2 || !emailPattern.test(email) || subject.length < 3 || message.length < 10) {
    return {
      status: "error",
      message: "Please complete every field with a valid email and a little more detail.",
    }
  }

  const rateKey = email
  const now = Date.now()
  const previousRequest = recentRequests.get(rateKey)
  if (previousRequest && now - previousRequest < 60_000) {
    return { status: "error", message: "Please wait a minute before sending another message." }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return { status: "error", message: "Mail delivery is temporarily unavailable. Please email Aarav directly." }
  }

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeSubject = escapeHtml(subject)
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />")

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "Aarav Portfolio <onboarding@resend.dev>",
        to: ["aaravkdash@gmail.com"],
        reply_to: email,
        subject: `Portfolio enquiry: ${subject}`,
        html: `
          <div style="background:#f3eee5;padding:32px;font-family:Arial,sans-serif;color:#191713">
            <div style="max-width:640px;margin:auto;background:#fff;padding:32px;border-top:4px solid #a08551">
              <p style="margin:0 0 8px;color:#81765f;font-size:12px;letter-spacing:1px;text-transform:uppercase">New portfolio enquiry</p>
              <h1 style="margin:0 0 24px;font-size:26px">${safeSubject}</h1>
              <p style="font-size:16px;line-height:1.7">${safeMessage}</p>
              <hr style="border:0;border-top:1px solid #ded6c9;margin:28px 0" />
              <p style="margin:4px 0"><strong>From:</strong> ${safeName}</p>
              <p style="margin:4px 0"><strong>Email:</strong> ${safeEmail}</p>
            </div>
          </div>
        `,
      }),
    })

    if (!response.ok) {
      return { status: "error", message: "The message could not be delivered. Please email Aarav directly." }
    }

    recentRequests.set(rateKey, now)
    return { status: "success", message: "Thank you—your message has been sent directly to Aarav." }
  } catch {
    return { status: "error", message: "The message could not be delivered. Please email Aarav directly." }
  }
}
