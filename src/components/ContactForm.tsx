"use client"

import { useActionState, useEffect, useRef } from "react"
import { sendContactEmail, type ContactState } from "@/app/(frontend)/actions"

const initialState: ContactState = { status: "idle", message: "" }

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactEmail, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset()
  }, [state.status])

  return (
    <form action={formAction} className="border-t border-[#181611]/20" ref={formRef}>
      <div className="grid gap-x-6 sm:grid-cols-2">
        <label className="border-b border-[#181611]/20 py-5">
          <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#776f64]">Your name</span>
          <input className="w-full bg-transparent text-sm outline-none placeholder:text-[#918779]" maxLength={80} name="name" placeholder="Name" required />
        </label>
        <label className="border-b border-[#181611]/20 py-5">
          <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#776f64]">Email address</span>
          <input className="w-full bg-transparent text-sm outline-none placeholder:text-[#918779]" maxLength={160} name="email" placeholder="you@email.com" required type="email" />
        </label>
      </div>
      <label className="block border-b border-[#181611]/20 py-5">
        <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#776f64]">What&apos;s this about?</span>
        <input className="w-full bg-transparent text-sm outline-none placeholder:text-[#918779]" maxLength={120} name="subject" placeholder="Performance, collaboration, studio work..." required />
      </label>
      <label className="block border-b border-[#181611]/20 py-5">
        <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#776f64]">Your message</span>
        <textarea className="min-h-28 w-full resize-none bg-transparent text-sm leading-6 outline-none placeholder:text-[#918779]" maxLength={3000} minLength={10} name="message" placeholder="Tell Aarav a little about your idea..." required rows={4} />
      </label>
      <label className="sr-only" aria-hidden="true">
        Website
        <input autoComplete="off" name="website" tabIndex={-1} />
      </label>
      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          className="inline-flex min-w-44 items-center justify-center gap-5 rounded-full bg-[#181611] px-6 py-3.5 text-[10px] uppercase tracking-[0.16em] text-[#eee8dc] transition hover:bg-[#8b713f] disabled:cursor-wait disabled:opacity-60"
          disabled={pending}
          type="submit"
        >
          {pending ? "Sending..." : "Send message"}
          <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24">
            <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          </svg>
        </button>
        <p aria-live="polite" className={`max-w-xs text-xs leading-5 ${state.status === "error" ? "text-[#9b3e34]" : "text-[#526b4c]"}`}>
          {state.message}
        </p>
      </div>
    </form>
  )
}
