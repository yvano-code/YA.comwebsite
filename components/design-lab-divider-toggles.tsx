"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Cinzel } from "next/font/google"

const cinzel = Cinzel({ subsets: ["latin"], weight: ["600", "700"] })

type SampleKey = "s1" | "s2" | "s3" | "s4" | "s5" | "s6"

function SunIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  )
}

function MoonIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function PreviewShell({
  number,
  title,
  subtitle,
  isDark,
  onToggle,
  children,
}: {
  number: string
  title: string
  subtitle: string
  isDark: boolean
  onToggle: () => void
  children: React.ReactNode
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
            Sample {number}
          </span>
          <h2 className="text-lg sm:text-xl font-semibold text-white mt-0.5">{title}</h2>
        </div>
        <span className="text-xs text-white/45 font-mono">{subtitle}</span>
      </div>

      <div
        className={`rounded-2xl border transition-colors duration-500 px-6 sm:px-10 py-10 ${
          isDark
            ? "bg-[#111217] border-white/10 text-white"
            : "bg-[#f6f5f2] border-black/10 text-black"
        }`}
      >
        {/* Simulated top context above divider */}
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.28em] opacity-45 mb-7">
          <span>YVANO ANTONIO — DIRECTOR / PRODUCER</span>
          <button
            type="button"
            onClick={onToggle}
            className="underline underline-offset-4 hover:opacity-100 cursor-pointer"
          >
            {isDark ? "Previewing: Dark" : "Previewing: Light"}
          </button>
        </div>

        {/* The Divider + Toggle Row */}
        <div className="py-2">{children}</div>

        {/* Simulated hero / bio hint below divider */}
        <div className="mt-7 flex items-center justify-between gap-4 opacity-55">
          <span
            className="text-lg sm:text-xl tracking-wide uppercase"
            style={{ fontFamily: cinzel.style.fontFamily }}
          >
            Selected Works &amp; Biography
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] hidden sm:inline">
            Toronto / Worldwide
          </span>
        </div>
      </div>
    </div>
  )
}

export function DesignLabDividerToggles() {
  const [modes, setModes] = useState<Record<SampleKey, boolean>>({
    s1: true,
    s2: true,
    s3: true,
    s4: true,
    s5: true,
    s6: true,
  })

  const toggle = (key: SampleKey) => {
    setModes((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const setAll = (dark: boolean) => {
    setModes({ s1: dark, s2: dark, s3: dark, s4: dark, s5: dark, s6: dark })
  }

  const allDark = Object.values(modes).every(Boolean)

  return (
    <section className="max-w-[1440px] mx-auto px-8 lg:px-12 pt-10 space-y-12">
      <div className="border-b border-white/10 pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
            Homepage Prep Lab
          </p>
          <h1
            className="text-3xl lg:text-4xl font-semibold mt-1 uppercase"
            style={{ fontFamily: cinzel.style.fontFamily }}
          >
            Sleek Divider + Dark/Light Mode Toggle (6 Samples)
          </h1>
          <p className="text-sm text-white/60 mt-2 max-w-2xl">
            Interactive concepts combining the gradient hairline divider with a theme switch. Click any toggle on the divider to flip that preview between Dark and Light mode.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAll(!allDark)}
          className="px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-xs font-mono uppercase tracking-wider text-white transition-colors cursor-pointer"
        >
          {allDark ? "Flip All to Light" : "Flip All to Dark"}
        </button>
      </div>

      {/* SAMPLE 01 — Center Medallion Interrupt */}
      <PreviewShell
        number="01"
        title="Center Medallion Interrupt"
        subtitle="Gradient hairline splits cleanly around a centered Sun/Moon medallion"
        isDark={modes.s1}
        onToggle={() => toggle("s1")}
      >
        <div className="mx-auto w-[88%] max-w-4xl flex items-center">
          <div
            aria-hidden="true"
            className={`flex-1 h-px transition-colors duration-500 ${
              modes.s1
                ? "bg-[linear-gradient(90deg,transparent_0%,rgba(161,161,170,0.18)_30%,rgba(255,255,255,0.65)_100%)]"
                : "bg-[linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.08)_30%,rgba(0,0,0,0.42)_100%)]"
            }`}
          />
          <button
            type="button"
            onClick={() => toggle("s1")}
            aria-pressed={!modes.s1}
            aria-label={modes.s1 ? "Switch to light mode" : "Switch to dark mode"}
            className={`group relative mx-3 inline-flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
              modes.s1
                ? "border-white/25 bg-[#181920] text-white/85 hover:border-white/60 hover:text-white shadow-[0_0_24px_rgba(255,255,255,0.08)] focus-visible:outline-white"
                : "border-black/20 bg-white text-black/80 hover:border-black/50 hover:text-black shadow-[0_2px_14px_rgba(0,0,0,0.08)] focus-visible:outline-black"
            }`}
          >
            <motion.span
              key={modes.s1 ? "sun" : "moon"}
              initial={{ rotate: -35, scale: 0.75, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="flex items-center justify-center"
            >
              {modes.s1 ? <SunIcon size={15} /> : <MoonIcon size={15} />}
            </motion.span>
          </button>
          <div
            aria-hidden="true"
            className={`flex-1 h-px transition-colors duration-500 ${
              modes.s1
                ? "bg-[linear-gradient(90deg,rgba(255,255,255,0.65)_0%,rgba(161,161,170,0.18)_70%,transparent_100%)]"
                : "bg-[linear-gradient(90deg,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.08)_70%,transparent_100%)]"
            }`}
          />
        </div>
      </PreviewShell>

      {/* SAMPLE 02 — Horizon Rail Slider */}
      <PreviewShell
        number="02"
        title="Horizon Rail Slider (The Line Is the Track)"
        subtitle="A gliding knob rides directly on the sleek divider rail"
        isDark={modes.s2}
        onToggle={() => toggle("s2")}
      >
        <div className="mx-auto w-[88%] max-w-4xl flex items-center gap-4">
          <div
            aria-hidden="true"
            className={`flex-1 h-px ${
              modes.s2
                ? "bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.35)_100%)]"
                : "bg-[linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.28)_100%)]"
            }`}
          />

          <button
            type="button"
            role="switch"
            aria-checked={modes.s2}
            aria-label={modes.s2 ? "Dark mode active, switch to light mode" : "Light mode active, switch to dark mode"}
            onClick={() => toggle("s2")}
            className="relative flex items-center w-24 h-11 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current rounded-full"
          >
            {/* Rail line */}
            <span
              aria-hidden="true"
              className={`w-full h-[2px] rounded-full transition-colors ${
                modes.s2 ? "bg-white/30 group-hover:bg-white/50" : "bg-black/25 group-hover:bg-black/45"
              }`}
            />
            {/* Sliding thumb */}
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              className={`absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center border shadow-md ${
                modes.s2
                  ? "right-0.5 bg-white text-black border-white"
                  : "left-0.5 bg-black text-white border-black"
              }`}
            >
              {modes.s2 ? <MoonIcon size={13} /> : <SunIcon size={13} />}
            </motion.span>
          </button>

          <div
            aria-hidden="true"
            className={`flex-1 h-px ${
              modes.s2
                ? "bg-[linear-gradient(90deg,rgba(255,255,255,0.35)_0%,transparent_100%)]"
                : "bg-[linear-gradient(90deg,rgba(0,0,0,0.28)_0%,transparent_100%)]"
            }`}
          />
        </div>
      </PreviewShell>

      {/* SAMPLE 03 — Segmented Split Pill */}
      <PreviewShell
        number="03"
        title="Segmented Split Capsule (Light | Dark)"
        subtitle="Explicit two-state pill centered on the divider — instant recognition"
        isDark={modes.s3}
        onToggle={() => toggle("s3")}
      >
        <div className="mx-auto w-[88%] max-w-4xl flex items-center">
          <div
            aria-hidden="true"
            className={`flex-1 h-px ${
              modes.s3
                ? "bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_100%)]"
                : "bg-[linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.32)_100%)]"
            }`}
          />

          <div
            role="group"
            aria-label="Color theme"
            className={`mx-3 inline-flex items-center p-1 rounded-full border backdrop-blur-md transition-colors ${
              modes.s3
                ? "border-white/15 bg-white/[0.04]"
                : "border-black/15 bg-black/[0.04]"
            }`}
          >
            <button
              type="button"
              onClick={() => setModes((p) => ({ ...p, s3: false }))}
              aria-pressed={!modes.s3}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] transition-all cursor-pointer ${
                !modes.s3
                  ? "bg-black text-white font-semibold shadow-sm"
                  : "text-white/55 hover:text-white"
              }`}
            >
              <SunIcon size={12} />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => setModes((p) => ({ ...p, s3: true }))}
              aria-pressed={modes.s3}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] transition-all cursor-pointer ${
                modes.s3
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "text-black/55 hover:text-black"
              }`}
            >
              <MoonIcon size={12} />
              <span>Dark</span>
            </button>
          </div>

          <div
            aria-hidden="true"
            className={`flex-1 h-px ${
              modes.s3
                ? "bg-[linear-gradient(90deg,rgba(255,255,255,0.45)_0%,transparent_100%)]"
                : "bg-[linear-gradient(90deg,rgba(0,0,0,0.32)_0%,transparent_100%)]"
            }`}
          />
        </div>
      </PreviewShell>

      {/* SAMPLE 04 — Horizon Sunrise / Crescent (Asymmetric Right Anchor) */}
      <PreviewShell
        number="04"
        title="Horizon Line Sunrise (Asymmetric Right Anchor)"
        subtitle="Divider acts as the horizon; sun/moon sits flush on the line to the right"
        isDark={modes.s4}
        onToggle={() => toggle("s4")}
      >
        <div className="mx-auto w-[88%] max-w-4xl relative flex items-center">
          <div
            aria-hidden="true"
            className={`w-full h-px transition-colors duration-500 ${
              modes.s4
                ? "bg-[linear-gradient(90deg,transparent_0%,rgba(161,161,170,0.2)_15%,rgba(255,255,255,0.68)_60%,rgba(255,255,255,0.18)_100%)]"
                : "bg-[linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.1)_15%,rgba(0,0,0,0.45)_60%,rgba(0,0,0,0.1)_100%)]"
            }`}
          />

          <button
            type="button"
            onClick={() => toggle("s4")}
            aria-pressed={!modes.s4}
            aria-label={modes.s4 ? "Switch to light mode" : "Switch to dark mode"}
            className={`ml-4 shrink-0 inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border text-[10px] font-mono uppercase tracking-[0.22em] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
              modes.s4
                ? "border-white/15 bg-[#111217] text-white/75 hover:text-white hover:border-white/40 focus-visible:outline-white"
                : "border-black/15 bg-[#f6f5f2] text-black/75 hover:text-black hover:border-black/40 focus-visible:outline-black"
            }`}
          >
            {/* Half-horizon graphic */}
            <span className="relative w-4 h-3 overflow-hidden flex items-end justify-center" aria-hidden="true">
              <motion.span
                animate={{ y: modes.s4 ? 4 : 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className={`w-3 h-3 rounded-full ${
                  modes.s4 ? "bg-white/70 shadow-[0_0_8px_rgba(255,255,255,0.6)]" : "bg-amber-500"
                }`}
              />
              <span
                className={`absolute bottom-0 inset-x-0 h-[1.5px] ${
                  modes.s4 ? "bg-white/70" : "bg-black/70"
                }`}
              />
            </span>
            <span>{modes.s4 ? "Night" : "Day"}</span>
          </button>
        </div>
      </PreviewShell>

      {/* SAMPLE 05 — Eclipse / Aperture Dial */}
      <PreviewShell
        number="05"
        title="Cinema Eclipse / Aperture Dial"
        subtitle="Lens-inspired overlapping eclipse disc centered on the sleek divider"
        isDark={modes.s5}
        onToggle={() => toggle("s5")}
      >
        <div className="mx-auto w-[88%] max-w-4xl flex items-center">
          <div
            aria-hidden="true"
            className={`flex-1 h-px ${
              modes.s5
                ? "bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.55)_100%)]"
                : "bg-[linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.4)_100%)]"
            }`}
          />

          <button
            type="button"
            onClick={() => toggle("s5")}
            aria-pressed={!modes.s5}
            aria-label={modes.s5 ? "Switch to light mode" : "Switch to dark mode"}
            className="group mx-2 p-2.5 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            <span
              className={`relative block w-7 h-7 rounded-full border transition-colors duration-300 overflow-hidden ${
                modes.s5
                  ? "border-white/50 bg-[#111217] group-hover:border-white"
                  : "border-black/40 bg-white group-hover:border-black"
              }`}
              aria-hidden="true"
            >
              {/* Bright core */}
              <span
                className={`absolute inset-1 rounded-full transition-colors duration-300 ${
                  modes.s5 ? "bg-white" : "bg-amber-400"
                }`}
              />
              {/* Sliding eclipse shadow */}
              <motion.span
                animate={{
                  x: modes.s5 ? 5 : 22,
                  y: modes.s5 ? -3 : -14,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className={`absolute inset-0.5 rounded-full ${
                  modes.s5 ? "bg-[#111217]" : "bg-white"
                }`}
              />
            </span>
          </button>

          <div
            aria-hidden="true"
            className={`flex-1 h-px ${
              modes.s5
                ? "bg-[linear-gradient(90deg,rgba(255,255,255,0.55)_0%,transparent_100%)]"
                : "bg-[linear-gradient(90deg,rgba(0,0,0,0.4)_0%,transparent_100%)]"
            }`}
          />
        </div>
      </PreviewShell>

      {/* SAMPLE 06 — Minimalist Editorial Text Break */}
      <PreviewShell
        number="06"
        title="Editorial Text-Break Switch"
        subtitle="Ultra-minimal typographic break in the hairline with live status dot"
        isDark={modes.s6}
        onToggle={() => toggle("s6")}
      >
        <div className="mx-auto w-[88%] max-w-4xl flex items-center">
          <div
            aria-hidden="true"
            className={`flex-1 h-px ${
              modes.s6
                ? "bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.4)_100%)]"
                : "bg-[linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.3)_100%)]"
            }`}
          />

          <button
            type="button"
            onClick={() => toggle("s6")}
            aria-pressed={!modes.s6}
            aria-label={modes.s6 ? "Switch to light mode" : "Switch to dark mode"}
            className={`mx-4 inline-flex items-center gap-3 px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-[0.26em] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              modes.s6
                ? "text-white/75 hover:text-white hover:bg-white/[0.05] focus-visible:outline-white"
                : "text-black/75 hover:text-black hover:bg-black/[0.05] focus-visible:outline-black"
            }`}
          >
            <span className={modes.s6 ? "opacity-35" : "font-bold opacity-100"}>
              LIGHT
            </span>
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                modes.s6 ? "bg-white" : "bg-black"
              }`}
            />
            <span className={modes.s6 ? "font-bold opacity-100" : "opacity-35"}>
              DARK
            </span>
          </button>

          <div
            aria-hidden="true"
            className={`flex-1 h-px ${
              modes.s6
                ? "bg-[linear-gradient(90deg,rgba(255,255,255,0.4)_0%,transparent_100%)]"
                : "bg-[linear-gradient(90deg,rgba(0,0,0,0.3)_0%,transparent_100%)]"
            }`}
          />
        </div>
      </PreviewShell>
    </section>
  )
}
