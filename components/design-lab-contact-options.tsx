"use client"

import { useState, type FormEvent } from "react"
import { Cinzel } from "next/font/google"
import { siteConfig } from "@/lib/site-config"

const cinzel = Cinzel({ subsets: ["latin"], weight: ["600", "700"] })

type OptionId = "opt1" | "opt2" | "opt3" | "opt4"

const INQUIRY_TYPES = ["Film / TV", "Commercial", "Music Video", "Collaboration"] as const

function StayInTouchBlock({
  variant = "centered",
  copied,
  onCopyEmail,
}: {
  variant?: "centered" | "left" | "boxed"
  copied: boolean
  onCopyEmail: () => void
}) {
  const { social, contact } = siteConfig

  const alignClass =
    variant === "left"
      ? "items-start text-left"
      : "items-center text-center"

  return (
    <div
      className={`flex flex-col ${alignClass} ${
        variant === "boxed"
          ? "rounded-2xl border border-white/10 bg-white/[0.02] p-7 lg:p-8 justify-between h-full"
          : "justify-center h-full"
      }`}
    >
      <div className={`flex flex-col ${alignClass}`}>
        <span className="text-[13px] lg:text-[14px] uppercase tracking-[0.25em] font-bold text-white/50 mb-8">
          LET&apos;S STAY IN TOUCH
        </span>

        <div
          className={`flex flex-row flex-wrap items-center gap-7 sm:gap-9 ${
            variant === "left" ? "justify-start" : "justify-center"
          }`}
        >
          {social.instagram && (
            <a
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white hover:text-white/50 transition-colors p-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <svg
                className="w-7 h-7 sm:w-[34px] sm:h-[34px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          )}

          {social.tiktok && (
            <a
              href={social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="text-white hover:text-white/50 transition-colors p-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <svg
                className="w-7 h-7 sm:w-[34px] sm:h-[34px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
          )}

          {social.twitch && (
            <a
              href={social.twitch}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitch"
              className="text-white hover:text-white/50 transition-colors p-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <svg
                className="w-7 h-7 sm:w-[34px] sm:h-[34px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 2H3v16h5v4l4-4h5l4-4V2zm-10 9V7m5 4V7" />
              </svg>
            </a>
          )}

          <a
            href={`mailto:${contact.email}`}
            aria-label="Email"
            className="text-white hover:text-white/50 transition-colors p-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <svg
              className="w-7 h-7 sm:w-[34px] sm:h-[34px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </a>
        </div>
      </div>

      <div
        className={`mt-9 pt-6 border-t border-white/10 w-full max-w-xs flex flex-col ${alignClass} gap-2`}
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40">
          Direct Email
        </span>
        <div className="flex items-center gap-3 flex-wrap">
          <a
            href={`mailto:${contact.email}`}
            className="text-xs sm:text-sm tracking-wide text-white/80 hover:text-white transition-colors"
          >
            {contact.email}
          </a>
          <button
            type="button"
            onClick={onCopyEmail}
            className="px-2.5 py-1 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-[10px] font-mono uppercase tracking-wider text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  )
}

export function DesignLabContactOptions() {
  const [sentMap, setSentMap] = useState<Record<OptionId, boolean>>({
    opt1: false,
    opt2: false,
    opt3: false,
    opt4: false,
  })
  const [opt4Topic, setOpt4Topic] = useState<string>(INQUIRY_TYPES[0])
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(siteConfig.contact.email).catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleSubmit = (id: OptionId) => (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSentMap((prev) => ({ ...prev, [id]: true }))
  }

  const resetForm = (id: OptionId) => {
    setSentMap((prev) => ({ ...prev, [id]: false }))
  }

  return (
    <section className="max-w-[1440px] mx-auto px-8 lg:px-12 pt-10 space-y-14">
      <div className="border-b border-white/10 pb-6">
        <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
          Footer Contact Sheet Lab
        </p>
        <h1
          className="text-3xl lg:text-4xl font-semibold mt-1 uppercase"
          style={{ fontFamily: cinzel.style.fontFamily }}
        >
          Contact Sheet + &ldquo;Let&apos;s Stay In Touch&rdquo; Side-by-Side (4 Options)
        </h1>
        <p className="text-sm text-white/60 mt-2 max-w-2xl">
          Four bottom-of-page layouts pairing a working contact sheet with the existing &ldquo;Let&apos;s Stay In Touch&rdquo; social block. Test any form to preview its submitted state.
        </p>
      </div>

      {/* OPTION 01 — Minimalist Editorial Split */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
              Option 01
            </span>
            <h2 className="text-xl font-semibold text-white mt-0.5">
              Minimalist Editorial Split (Hairline Underline Inputs)
            </h2>
          </div>
          <span className="text-xs text-white/45 font-mono">
            Matches existing /contact page aesthetic • Seamless over dark background
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121318] px-8 py-12 lg:px-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center">
            {/* Left: Contact Sheet */}
            <div className="lg:col-span-7 lg:pr-14 lg:border-r lg:border-white/10">
              <p className="text-[11px] uppercase tracking-[0.25em] font-bold text-white/45 mb-2">
                INQUIRIES &amp; BOOKINGS
              </p>
              <h3
                className="text-2xl lg:text-3xl uppercase tracking-wide text-white mb-8"
                style={{ fontFamily: cinzel.style.fontFamily }}
              >
                Send a Note
              </h3>

              {sentMap.opt1 ? (
                <div className="py-10 space-y-4">
                  <p className="text-sm text-white/85">
                    Inquiry received (Design Lab preview). Thank you for reaching out.
                  </p>
                  <button
                    type="button"
                    onClick={() => resetForm("opt1")}
                    className="text-xs font-mono uppercase tracking-[0.2em] text-white/60 hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit("opt1")} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="opt1-name"
                        className="text-[11px] uppercase tracking-[0.2em] text-white/55 font-semibold"
                      >
                        Name <span aria-hidden="true" className="text-red-400">*</span>
                      </label>
                      <input
                        id="opt1-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Your name"
                        className="min-h-[48px] bg-transparent border-b border-white/20 py-2 text-base text-white placeholder:text-white/30 focus:outline-none focus-visible:border-white transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="opt1-email"
                        className="text-[11px] uppercase tracking-[0.2em] text-white/55 font-semibold"
                      >
                        Email <span aria-hidden="true" className="text-red-400">*</span>
                      </label>
                      <input
                        id="opt1-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        placeholder="you@studio.com"
                        className="min-h-[48px] bg-transparent border-b border-white/20 py-2 text-base text-white placeholder:text-white/30 focus:outline-none focus-visible:border-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="opt1-message"
                      className="text-[11px] uppercase tracking-[0.2em] text-white/55 font-semibold"
                    >
                      Message <span aria-hidden="true" className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="opt1-message"
                      name="message"
                      rows={3}
                      required
                      placeholder="Tell me about your project, timeline, or inquiry..."
                      className="bg-transparent border-b border-white/20 py-2 text-base text-white placeholder:text-white/30 focus:outline-none focus-visible:border-white transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="min-h-[48px] inline-flex items-center gap-3 text-xs font-bold tracking-[0.24em] uppercase text-white hover:text-white/65 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      <span>→ SEND MESSAGE</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right: Let's Stay In Touch */}
            <div className="lg:col-span-5 lg:pl-14">
              <StayInTouchBlock
                variant="centered"
                copied={copied}
                onCopyEmail={handleCopyEmail}
              />
            </div>
          </div>
        </div>
      </div>

      {/* OPTION 02 — Frosted Glass Contact Card + Social Rail */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
              Option 02
            </span>
            <h2 className="text-xl font-semibold text-white mt-0.5">
              Frosted Glass Contact Card + Balanced Social Rail
            </h2>
          </div>
          <span className="text-xs text-white/45 font-mono">
            Soft elevated card • High-contrast rounded inputs &amp; pill CTA
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#121318] via-[#0d0e12] to-[#121318] px-8 py-12 lg:px-14 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left: Glass Card */}
            <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-white/[0.03] backdrop-blur-md p-7 lg:p-9">
              <div className="flex items-start justify-between gap-4 mb-7">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-white/45">
                    Contact Sheet
                  </span>
                  <h3 className="text-2xl font-bold tracking-tight text-white mt-1">
                    Start a Conversation
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-wider text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Available
                </span>
              </div>

              {sentMap.opt2 ? (
                <div className="py-10 space-y-4">
                  <p className="text-sm text-white/85">
                    Message sent (Design Lab preview). Expect a reply at your email soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => resetForm("opt2")}
                    className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold uppercase tracking-wider text-white cursor-pointer transition-colors"
                  >
                    Reset Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit("opt2")} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="opt2-name" className="text-xs font-medium text-white/75">
                        Name <span aria-hidden="true" className="text-red-400">*</span>
                      </label>
                      <input
                        id="opt2-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Jane Doe"
                        className="min-h-[48px] rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-base text-white placeholder:text-white/30 focus:outline-none focus-visible:border-white/60 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="opt2-email" className="text-xs font-medium text-white/75">
                        Email <span aria-hidden="true" className="text-red-400">*</span>
                      </label>
                      <input
                        id="opt2-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        placeholder="jane@company.com"
                        className="min-h-[48px] rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-base text-white placeholder:text-white/30 focus:outline-none focus-visible:border-white/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="opt2-message" className="text-xs font-medium text-white/75">
                      Project Details <span aria-hidden="true" className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="opt2-message"
                      name="message"
                      rows={3}
                      required
                      placeholder="Share a brief overview of what you're working on..."
                      className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-white/30 focus:outline-none focus-visible:border-white/60 transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-1 flex items-center justify-between gap-4 flex-wrap">
                    <span className="text-xs text-white/40">
                      Usually responds within 24–48 hours.
                    </span>
                    <button
                      type="submit"
                      className="min-h-[48px] px-7 rounded-full bg-white text-black text-xs font-bold uppercase tracking-[0.18em] hover:bg-white/85 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Send Inquiry →
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right: Let's Stay In Touch */}
            <div className="lg:col-span-5">
              <StayInTouchBlock
                variant="boxed"
                copied={copied}
                onCopyEmail={handleCopyEmail}
              />
            </div>
          </div>
        </div>
      </div>

      {/* OPTION 03 — Cinema Call Sheet / Production Dossier */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
              Option 03
            </span>
            <h2 className="text-xl font-semibold text-white mt-0.5">
              Cinema Call Sheet (Mono Indices + Sharp Grid)
            </h2>
          </div>
          <span className="text-xs text-white/45 font-mono">
            Film-production aesthetic • Numbered fields + crisp 1px grid
          </span>
        </div>

        <div className="rounded-2xl border border-white/15 bg-[#0c0d11] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Call Sheet Form */}
            <div className="lg:col-span-7 p-8 lg:p-11 border-b lg:border-b-0 lg:border-r border-white/15">
              <div className="flex items-center justify-between pb-5 mb-7 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-black tracking-[0.2em] text-red-500 uppercase">
                    YA.
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-white/60">
                    CALL SHEET // CONTACT
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">
                  DIRECT LINE
                </span>
              </div>

              {sentMap.opt3 ? (
                <div className="py-10 space-y-4">
                  <p className="text-sm font-mono text-white/85">
                    [DISPATCHED] Your call sheet note has been logged (preview).
                  </p>
                  <button
                    type="button"
                    onClick={() => resetForm("opt3")}
                    className="px-4 py-2 border border-white/25 text-xs font-mono uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    New Dispatch
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit("opt3")} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="opt3-name"
                        className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50"
                      >
                        01 / Name <span aria-hidden="true" className="text-red-500">*</span>
                      </label>
                      <input
                        id="opt3-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Full name"
                        className="min-h-[48px] bg-black/40 border border-white/15 px-3.5 py-2 text-base text-white placeholder:text-white/25 focus:outline-none focus-visible:border-white transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="opt3-email"
                        className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50"
                      >
                        02 / Email <span aria-hidden="true" className="text-red-500">*</span>
                      </label>
                      <input
                        id="opt3-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        placeholder="name@domain.com"
                        className="min-h-[48px] bg-black/40 border border-white/15 px-3.5 py-2 text-base text-white placeholder:text-white/25 focus:outline-none focus-visible:border-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="opt3-subject"
                      className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50"
                    >
                      03 / Production or Subject
                    </label>
                    <input
                      id="opt3-subject"
                      name="subject"
                      type="text"
                      placeholder="Feature, Commercial, Press, etc."
                      className="min-h-[48px] bg-black/40 border border-white/15 px-3.5 py-2 text-base text-white placeholder:text-white/25 focus:outline-none focus-visible:border-white transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="opt3-message"
                      className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50"
                    >
                      04 / Brief <span aria-hidden="true" className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="opt3-message"
                      name="message"
                      rows={3}
                      required
                      placeholder="Dates, scope, or message..."
                      className="bg-black/40 border border-white/15 px-3.5 py-2.5 text-base text-white placeholder:text-white/25 focus:outline-none focus-visible:border-white transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="min-h-[48px] px-6 bg-white text-black text-xs font-mono font-bold uppercase tracking-[0.22em] hover:bg-red-600 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Dispatch Inquiry ↗
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right: Let's Stay In Touch */}
            <div className="lg:col-span-5 p-8 lg:p-11 flex items-center justify-center bg-white/[0.015]">
              <StayInTouchBlock
                variant="centered"
                copied={copied}
                onCopyEmail={handleCopyEmail}
              />
            </div>
          </div>
        </div>
      </div>

      {/* OPTION 04 — Compact Pill-Tag Quick Contact Sheet */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
              Option 04
            </span>
            <h2 className="text-xl font-semibold text-white mt-0.5">
              Compact Pill-Tag Contact Sheet (Low Vertical Footprint)
            </h2>
          </div>
          <span className="text-xs text-white/45 font-mono">
            Quick topic chips • Keeps the bottom of the page tight &amp; scannable
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121318] px-8 py-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Compact Form */}
            <div className="lg:col-span-7">
              {sentMap.opt4 ? (
                <div className="py-6 space-y-3">
                  <p className="text-sm text-white/85">
                    Sent under <span className="font-semibold text-white">{opt4Topic}</span> (Design Lab preview).
                  </p>
                  <button
                    type="button"
                    onClick={() => resetForm("opt4")}
                    className="text-xs font-mono uppercase tracking-wider text-white/60 hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Write another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit("opt4")} className="space-y-4">
                  <fieldset className="space-y-2">
                    <legend className="text-[11px] uppercase tracking-[0.22em] font-bold text-white/50">
                      Quick Inquiry Topic
                    </legend>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {INQUIRY_TYPES.map((topic) => {
                        const active = opt4Topic === topic
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setOpt4Topic(topic)}
                            aria-pressed={active}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? "bg-white text-black font-semibold"
                                : "bg-white/5 border border-white/12 text-white/70 hover:text-white hover:border-white/30"
                            }`}
                          >
                            {topic}
                          </button>
                        )
                      })}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="opt4-name" className="text-[11px] uppercase tracking-[0.18em] text-white/55 font-medium">
                        Name <span aria-hidden="true" className="text-red-400">*</span>
                      </label>
                      <input
                        id="opt4-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Your name"
                        className="w-full min-h-[48px] rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-base text-white placeholder:text-white/35 focus:outline-none focus-visible:border-white/60 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="opt4-email" className="text-[11px] uppercase tracking-[0.18em] text-white/55 font-medium">
                        Email <span aria-hidden="true" className="text-red-400">*</span>
                      </label>
                      <input
                        id="opt4-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        placeholder="you@domain.com"
                        className="w-full min-h-[48px] rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-base text-white placeholder:text-white/35 focus:outline-none focus-visible:border-white/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                    <div className="flex-1 flex flex-col gap-1">
                      <label htmlFor="opt4-message" className="text-[11px] uppercase tracking-[0.18em] text-white/55 font-medium">
                        Note <span aria-hidden="true" className="text-red-400">*</span>
                      </label>
                      <textarea
                        id="opt4-message"
                        name="message"
                        rows={2}
                        required
                        placeholder="Short note or project link..."
                        className="w-full rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-base text-white placeholder:text-white/35 focus:outline-none focus-visible:border-white/60 transition-colors resize-y"
                      />
                    </div>
                    <button
                      type="submit"
                      className="min-h-[48px] px-6 rounded-lg bg-white text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-white/85 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Send →
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right: Let's Stay In Touch */}
            <div className="lg:col-span-5 lg:pl-6">
              <StayInTouchBlock
                variant="centered"
                copied={copied}
                onCopyEmail={handleCopyEmail}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
