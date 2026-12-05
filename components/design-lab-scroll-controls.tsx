"use client"

import { useRef } from "react"
import Image from "next/image"
import { Cinzel } from "next/font/google"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"

const cinzel = Cinzel({ subsets: ["latin"], weight: ["600", "700"] })

function SampleCardRow({
  rowRef,
  overlayControls,
}: {
  rowRef: React.RefObject<HTMLDivElement | null>
  overlayControls?: React.ReactNode
}) {
  const credits = [...siteConfig.imdbCredits].reverse().slice(0, 6)

  return (
    <div className="relative group/row">
      <div
        ref={rowRef}
        className="flex items-stretch gap-3.5 overflow-x-auto hide-scrollbar pb-1 scroll-smooth"
      >
        {credits.map((credit) => (
          <div
            key={credit.title}
            className="relative flex-none w-[210px] h-[250px] rounded-xl overflow-hidden bg-zinc-900 border border-white/10"
          >
            {credit.image && (
              <Image
                src={credit.image}
                alt={credit.title}
                fill
                className="object-cover opacity-85"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <div className="text-[9px] font-mono uppercase tracking-widest text-white/55">
                {credit.year}
              </div>
              <div
                className="text-xs font-semibold uppercase tracking-wide text-white truncate mt-0.5"
                style={{ fontFamily: cinzel.style.fontFamily }}
              >
                {credit.title}
              </div>
            </div>
          </div>
        ))}
      </div>
      {overlayControls}
    </div>
  )
}

export function DesignLabScrollControls() {
  const ref1 = useRef<HTMLDivElement>(null)
  const ref2 = useRef<HTMLDivElement>(null)
  const ref3 = useRef<HTMLDivElement>(null)
  const ref4 = useRef<HTMLDivElement>(null)
  const ref5 = useRef<HTMLDivElement>(null)
  const ref6 = useRef<HTMLDivElement>(null)

  const scrollRow = (ref: React.RefObject<HTMLDivElement | null>, dir: -1 | 1) => {
    ref.current?.scrollBy({ left: dir * 360, behavior: "smooth" })
  }

  return (
    <section className="max-w-[1440px] mx-auto px-8 lg:px-12 pt-10 space-y-12">
      <div className="border-b border-white/10 pb-6">
        <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
          Filmography Row Navigation
        </p>
        <h1
          className="text-3xl lg:text-4xl font-semibold mt-1 uppercase"
          style={{ fontFamily: cinzel.style.fontFamily }}
        >
          Carousel Control Alternatives (6 Samples)
        </h1>
        <p className="text-sm text-white/60 mt-2 max-w-2xl">
          Clean, static alternatives to the &ldquo;Swipe&rdquo; pill with no moving arrow. Click the controls in any sample to scroll the live filmography row.
        </p>
      </div>

      {/* SAMPLE 01 — Dual Chrome Circle Chevrons */}
      <div className="rounded-2xl border border-white/10 bg-[#111217] p-7 lg:p-9 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
              Sample 01
            </span>
            <h2
              className="text-2xl lg:text-3xl font-semibold uppercase tracking-wide text-white mt-1"
              style={{ fontFamily: cinzel.style.fontFamily }}
            >
              Credits &amp; Filmography
            </h2>
            <p className="text-xs text-white/45 mt-1">
              Dual Chrome Circle Chevrons — right-aligned pair matching the hero mute button
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRow(ref1, -1)}
              aria-label="Scroll left"
              className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-[linear-gradient(180deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.04)_100%)] text-white border border-white/20 border-t-white/40 backdrop-blur-md hover:border-white/50 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(ref1, 1)}
              aria-label="Scroll right"
              className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-[linear-gradient(180deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.04)_100%)] text-white border border-white/20 border-t-white/40 backdrop-blur-md hover:border-white/50 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <SampleCardRow rowRef={ref1} />
      </div>

      {/* SAMPLE 02 — Squared Chrome Prev/Next Pair */}
      <div className="rounded-2xl border border-white/10 bg-[#111217] p-7 lg:p-9 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
              Sample 02
            </span>
            <h2
              className="text-2xl lg:text-3xl font-semibold uppercase tracking-wide text-white mt-1"
              style={{ fontFamily: cinzel.style.fontFamily }}
            >
              Credits &amp; Filmography
            </h2>
            <p className="text-xs text-white/45 mt-1">
              Squared Chrome Pair — 5px corners matching the Watch Now button
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRow(ref2, -1)}
              aria-label="Scroll left"
              className="w-9 h-9 rounded-[5px] inline-flex items-center justify-center bg-[linear-gradient(180deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.04)_100%)] text-white border border-white/20 border-t-white/40 backdrop-blur-md hover:border-white/50 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(ref2, 1)}
              aria-label="Scroll right"
              className="w-9 h-9 rounded-[5px] inline-flex items-center justify-center bg-[linear-gradient(180deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.04)_100%)] text-white border border-white/20 border-t-white/40 backdrop-blur-md hover:border-white/50 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <SampleCardRow rowRef={ref2} />
      </div>

      {/* SAMPLE 03 — Minimalist Editorial Prev / Next Text */}
      <div className="rounded-2xl border border-white/10 bg-[#111217] p-7 lg:p-9 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
              Sample 03
            </span>
            <h2
              className="text-2xl lg:text-3xl font-semibold uppercase tracking-wide text-white mt-1"
              style={{ fontFamily: cinzel.style.fontFamily }}
            >
              Credits &amp; Filmography
            </h2>
            <p className="text-xs text-white/45 mt-1">
              Editorial Text Controls — pure typography, zero chrome box
            </p>
          </div>

          <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.24em] text-white/60">
            <button
              type="button"
              onClick={() => scrollRow(ref3, -1)}
              className="inline-flex items-center gap-1.5 py-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <span>←</span>
              <span>Prev</span>
            </button>
            <span className="w-px h-3 bg-white/15" aria-hidden="true" />
            <button
              type="button"
              onClick={() => scrollRow(ref3, 1)}
              className="inline-flex items-center gap-1.5 py-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <span>Next</span>
              <span>→</span>
            </button>
          </div>
        </div>
        <SampleCardRow rowRef={ref3} />
      </div>

      {/* SAMPLE 04 — Unified Segmented Chrome Pill */}
      <div className="rounded-2xl border border-white/10 bg-[#111217] p-7 lg:p-9 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
              Sample 04
            </span>
            <h2
              className="text-2xl lg:text-3xl font-semibold uppercase tracking-wide text-white mt-1"
              style={{ fontFamily: cinzel.style.fontFamily }}
            >
              Credits &amp; Filmography
            </h2>
            <p className="text-xs text-white/45 mt-1">
              Unified Segmented Chrome Capsule — single compact split pill
            </p>
          </div>

          <div className="inline-flex items-center rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.03)_100%)] border border-white/20 border-t-white/35 backdrop-blur-md overflow-hidden">
            <button
              type="button"
              onClick={() => scrollRow(ref4, -1)}
              aria-label="Scroll left"
              className="px-3.5 py-2 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="w-px h-4 bg-white/15" aria-hidden="true" />
            <button
              type="button"
              onClick={() => scrollRow(ref4, 1)}
              aria-label="Scroll right"
              className="px-3.5 py-2 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <SampleCardRow rowRef={ref4} />
      </div>

      {/* SAMPLE 05 — Hairline + Quiet Arrows Inline */}
      <div className="rounded-2xl border border-white/10 bg-[#111217] p-7 lg:p-9 space-y-6">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
              Sample 05
            </span>
            <h2
              className="text-2xl lg:text-3xl font-semibold uppercase tracking-wide text-white mt-1"
              style={{ fontFamily: cinzel.style.fontFamily }}
            >
              Credits &amp; Filmography
            </h2>
            <p className="text-xs text-white/45 mt-1">
              Hairline Rule + Quiet Arrows — minimal rule bridges heading to controls
            </p>
          </div>

          <div className="hidden sm:block flex-1 h-px bg-[linear-gradient(90deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0.04)_100%)]" />

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollRow(ref5, -1)}
              aria-label="Scroll left"
              className="w-8 h-8 rounded-full border border-white/15 text-white/65 hover:text-white hover:border-white/40 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(ref5, 1)}
              aria-label="Scroll right"
              className="w-8 h-8 rounded-full border border-white/15 text-white/65 hover:text-white hover:border-white/40 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <SampleCardRow rowRef={ref5} />
      </div>

      {/* SAMPLE 06 — Edge-Floating Card Rail Arrows */}
      <div className="rounded-2xl border border-white/10 bg-[#111217] p-7 lg:p-9 space-y-6">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
            Sample 06
          </span>
          <h2
            className="text-2xl lg:text-3xl font-semibold uppercase tracking-wide text-white mt-1"
            style={{ fontFamily: cinzel.style.fontFamily }}
          >
            Credits &amp; Filmography
          </h2>
          <p className="text-xs text-white/45 mt-1">
            Edge-Floating Rail Arrows — pure heading with hover-reveal chrome arrows on the cards
          </p>
        </div>

        <SampleCardRow
          rowRef={ref6}
          overlayControls={
            <>
              <button
                type="button"
                onClick={() => scrollRow(ref6, -1)}
                aria-label="Scroll left"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/65 border border-white/25 text-white backdrop-blur-md inline-flex items-center justify-center opacity-0 group-hover/row:opacity-100 hover:bg-black/85 hover:border-white/50 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow(ref6, 1)}
                aria-label="Scroll right"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/65 border border-white/25 text-white backdrop-blur-md inline-flex items-center justify-center opacity-0 group-hover/row:opacity-100 hover:bg-black/85 hover:border-white/50 transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          }
        />
      </div>
    </section>
  )
}
