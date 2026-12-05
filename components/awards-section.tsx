"use client"

import { useState, useRef } from "react"
import { siteConfig } from "@/lib/site-config"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function DesktopAwardsSection({ compactBottom = false }: { compactBottom?: boolean }) {
  return (
    <section
      className={`hidden lg:block px-6 lg:px-12 relative z-10 ${compactBottom ? "pt-4 pb-0" : "mt-12 pb-12 pt-16"}`}
      style={{ fontFamily: 'var(--font-manrope), sans-serif' }}
    >
      <div className={compactBottom ? "mb-14" : "mb-24"}>
        <h3 className="text-3xl md:text-4xl lg:text-[56px] font-semibold tracking-wide uppercase leading-[1.1] text-black dark:text-white transition-colors" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
          Awards & Official Selections
        </h3>
      </div>

      <div className="grid grid-cols-4 gap-0 mb-12">
        {siteConfig.awards.map((award, idx) => (
          <div key={idx} className={`relative flex flex-col px-5 xl:px-6 ${idx !== 0 ? 'border-l border-black/10 dark:border-white/15' : 'pl-0'}`}>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-black/50 dark:text-white/50 mb-4 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-black/20 dark:bg-white/30"></div>
              {award.status}
            </div>
            <h4 className="flex-1 text-2xl xl:text-[26px] font-semibold tracking-wide uppercase leading-[1.15] mb-3 text-black dark:text-white transition-colors" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
              {award.title}
            </h4>
            <p className="mt-auto text-[10.5px] xl:text-[11.5px] tracking-[-0.01em] whitespace-nowrap leading-relaxed text-black/70 dark:text-white/70 font-medium">
              {award.description}
            </p>
          </div>
        ))}
      </div>

      {/* Laurels Banner Images Stacked */}
      <div className={`w-full relative overflow-hidden ${compactBottom ? "-mb-[12vw] xl:-mb-[10vw]" : "-mb-[15vw] xl:-mb-[10vw]"}`}>
        <div className="flex w-full flex-col items-center pt-8 pb-0 gap-0">
          <div className="w-[89%] relative z-10">
            <Image 
              src="/projects/bbt_laurels_nobg.png"
              alt="Festival Laurels"
              width={2000}
              height={400}
              priority={true}
              unoptimized={true}
              className="w-full h-auto object-contain dark:invert transition-all"
            />
          </div>
          <div className="w-[89%] -mt-[15%] relative z-0">
            <Image 
              src="/projects/official_selects_1_nobg.png"
              alt="Official Selection"
              width={2000}
              height={400}
              priority={true}
              unoptimized={true}
              className="w-full h-auto object-contain dark:invert transition-all"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export function AwardsSection({
  children,
  hideDesktopAwards = false,
}: {
  children?: React.ReactNode
  hideDesktopAwards?: boolean
}) {
  const credits = [...siteConfig.imdbCredits].reverse()
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const desktopRowRef = useRef<HTMLDivElement>(null)

  return (
    <div className={`w-full relative flex flex-col pb-0 bg-transparent ${hideDesktopAwards ? "pt-16 md:pt-24 lg:pt-2" : "pt-16 md:pt-24"}`}>
      
      {/* ── CREDITS & FILMOGRAPHY ── */}
      <section className="w-full pt-8 relative z-10 desktop-font-body">
        <div className="px-6 lg:px-12 flex flex-col md:flex-row items-start md:items-end gap-6 lg:gap-12 mb-8 lg:mb-16">
          <h3 className="text-3xl md:text-4xl lg:text-[56px] font-semibold tracking-wide uppercase leading-[1.1] text-black dark:text-white transition-colors desktop-font-display" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
            Credits & Filmography
          </h3>
        </div>

        {/* Mobile Snap Carousel (Unchanged) */}
        <div className="flex md:hidden overflow-x-auto gap-4 snap-x snap-mandatory hide-scrollbar px-6 w-full">
          {credits.map((credit, idx) => (
            <div 
              key={idx} 
              className="flex-none w-[85vw] snap-center relative bg-zinc-900 rounded-2xl overflow-hidden p-6 flex flex-col justify-between min-h-[50vh] sm:min-h-[60vh] border border-white/5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)]"
            >
              {/* Image Background */}
              {credit.image && (
                <>
                  <div 
                    className="absolute inset-0 w-full h-full z-0 overflow-hidden" 
                    style={
                      // @ts-ignore
                      credit.imageScale ? { transform: `scale(${credit.imageScale})` } : undefined
                    }
                  >
                    <Image 
                      src={credit.image}
                      alt={credit.title}
                      fill
                      unoptimized={true}
                      className="object-cover opacity-60"
                      style={{
                        // @ts-ignore
                        objectPosition: credit.imagePosition || "center"
                      }}
                    />
                  </div>
                  {/* Gradients to ensure text readability */}
                  <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
                    <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-black via-black/80 to-transparent" />
                    <div className="absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-black/80 to-transparent" />
                  </div>
                </>
              )}

              {/* Top: Year and Type Pill */}
              <div className="relative z-10 flex justify-between items-start w-full">
                <span className="text-white/80 font-mono tracking-widest text-xs font-bold pt-1">
                  {credit.year.split('').join(' ')}
                </span>
                <span className="px-3 py-1 text-[8px] sm:text-[9px] font-bold tracking-widest text-white/90 border border-white/20 rounded-full uppercase backdrop-blur-md bg-black/20">
                  {credit.type}
                </span>
              </div>

              {/* Bottom: Title and Roles */}
              <div className="relative z-10 w-full pt-12">
                {credit.note && (
                  <div className="mb-4">
                    <p className="text-[8px] font-bold tracking-widest text-white uppercase border-l-2 border-[#E05D4C] pl-2">
                      {credit.note}
                    </p>
                  </div>
                )}
                
                <div className="w-full h-[1px] bg-white/20 mb-4" />
                
                <h4 className="text-2xl sm:text-3xl font-bold tracking-wide text-white uppercase mb-1" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
                  {credit.title}
                </h4>
                
                <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.15em] text-white/60 uppercase">
                  {credit.roles.join(" & ")}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Concept 04 — Large Smooth Expandable Split Spotlight Row */}
        <div
          ref={desktopRowRef}
          className="hidden md:flex items-stretch gap-5 overflow-x-auto hide-scrollbar px-6 lg:px-12 pb-6 w-full"
        >
          {credits.map((credit, idx) => {
            const isExpanded = idx === expandedIndex
            // @ts-ignore
            const summary: string | undefined = credit.summary
            // @ts-ignore
            const affiliates: { label: string; url: string }[] | undefined = credit.affiliates

            return (
              <div
                key={`desktop-credit-${credit.title}`}
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                style={{ willChange: "width" }}
                className={`relative flex-none h-[60vh] lg:h-[65vh] min-h-[540px] rounded-2xl overflow-hidden cursor-pointer border transition-[width,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isExpanded
                    ? "w-[920px] xl:w-[1020px] bg-white/95 dark:bg-[#121318] border-black/20 dark:border-white/30 shadow-2xl"
                    : "w-[440px] xl:w-[490px] bg-zinc-900 border-black/10 dark:border-white/10 hover:border-black/35 dark:hover:border-white/40 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)]"
                }`}
              >
                {/* Sample A: Unified Full-Card Ambient Glow (visible when expanded) */}
                {credit.image && (
                  <img
                    src={credit.image}
                    alt=""
                    className={`absolute inset-0 w-full h-full object-cover blur-3xl scale-125 pointer-events-none transition-opacity duration-300 ${
                      isExpanded ? "opacity-25 dark:opacity-35" : "opacity-0"
                    }`}
                  />
                )}

                {/* Left Poster Layer (dissolves cleanly via CSS mask when expanded) */}
                <div
                  className="absolute inset-y-0 left-0 w-[440px] xl:w-[490px] overflow-hidden"
                  style={
                    isExpanded
                      ? {
                          maskImage:
                            "linear-gradient(to right, black 0%, black 58%, rgba(0,0,0,0.45) 84%, transparent 100%)",
                          WebkitMaskImage:
                            "linear-gradient(to right, black 0%, black 58%, rgba(0,0,0,0.45) 84%, transparent 100%)",
                        }
                      : undefined
                  }
                >
                  {credit.image && (
                    <div
                      className="absolute inset-0 w-full h-full"
                      style={
                        // @ts-ignore
                        credit.imageScale ? { transform: `scale(${credit.imageScale})` } : undefined
                      }
                    >
                      <Image
                        src={credit.image}
                        alt={credit.title}
                        fill
                        unoptimized={true}
                        className={`object-cover transition-opacity duration-300 ${
                          isExpanded ? "opacity-100" : "opacity-80"
                        }`}
                        style={{
                          // @ts-ignore
                          objectPosition: credit.imagePosition || "center",
                        }}
                      />
                    </div>
                  )}

                  {/* Collapsed Poster Overlay */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-200 pointer-events-none ${
                      isExpanded ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/20" />
                    <div className="relative z-10 h-full p-6 flex flex-col justify-between text-white">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-white/85 font-bold tracking-widest">
                          {credit.year}
                        </span>
                        <span className="px-3 py-1 text-[9px] font-bold tracking-widest uppercase rounded-full border border-white/25 bg-black/30 backdrop-blur-md">
                          {credit.type}
                        </span>
                      </div>

                      <div>
                        <div className="w-full h-[1px] bg-white/20 mb-4" />
                        <h4
                          className="text-2xl font-bold uppercase leading-tight text-white"
                          style={{ fontFamily: "var(--font-cinzel), serif" }}
                        >
                          {credit.title}
                        </h4>
                        <div className="text-[11px] font-bold tracking-[0.15em] text-white/65 uppercase mt-1.5">
                          {credit.roles.join(" & ")}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Info Panel anchored to poster edge (never shifts/jumps with card right edge) */}
                <div
                  className={`absolute inset-y-0 left-[410px] xl:left-[460px] z-10 w-[510px] xl:w-[560px] flex flex-col justify-between p-9 xl:p-11 pl-12 text-black dark:text-white transition-opacity ease-out ${
                    isExpanded
                      ? "opacity-100 duration-300 delay-75 pointer-events-auto"
                      : "opacity-0 duration-150 pointer-events-none"
                  }`}
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-black/50 dark:text-white/50 mb-4">
                      <span>{credit.year} • {credit.type}</span>
                    </div>

                    <h4
                      className="text-4xl xl:text-[42px] font-bold uppercase leading-[1.06] tracking-tight"
                      style={{ fontFamily: "var(--font-cinzel), serif" }}
                    >
                      {credit.title}
                    </h4>

                    <div className="text-xs font-bold tracking-[0.18em] text-black/65 dark:text-white/65 uppercase mt-2.5">
                      Role: {credit.roles.join(" & ")}
                    </div>

                    {credit.note && (
                      <p className="mt-5 text-[11px] font-bold tracking-widest uppercase border-l-2 border-[#E05D4C] pl-3 text-black/80 dark:text-white/85">
                        {credit.note}
                      </p>
                    )}

                    {summary && (
                      <p className="text-[15px] text-black/75 dark:text-white/75 leading-relaxed mt-5">
                        {summary}
                      </p>
                    )}
                  </div>

                  <div className="relative z-10">
                    {affiliates && affiliates.length > 0 ? (
                      <div className="pt-5 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-3">
                        {affiliates.map((aff) => (
                          <a
                            key={aff.label}
                            href={aff.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.02)_100%)] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.06)_100%)] text-black/85 dark:text-white border border-black/15 dark:border-white/25 border-t-black/25 dark:border-t-white/45 backdrop-blur-md text-xs font-bold uppercase tracking-wider shadow-[0_6px_18px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:border-black/35 dark:hover:border-white/50 dark:hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.3)_0%,rgba(255,255,255,0.1)_100%)] transition-all"
                          >
                            <span>{aff.label}</span>
                            <span>↗</span>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <div className="pt-5 border-t border-black/10 dark:border-white/10 text-[11px] font-mono uppercase tracking-[0.2em] text-black/40 dark:text-white/40">
                        {credit.year} Production Credit
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {children}

      {/* ── DESKTOP VIEW: AWARDS & OFFICIAL SELECTIONS ── */}
      {!hideDesktopAwards && <DesktopAwardsSection />}

      {/* ── MOBILE VIEW: AWARDS & OFFICIAL SELECTIONS ── */}
      <section className="lg:hidden px-6 lg:px-12 pt-16 pb-16 relative z-10">
        <h3 className="text-3xl md:text-4xl lg:text-[60px] font-semibold tracking-wide uppercase leading-[1.1] text-black dark:text-white transition-colors mb-8" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
            Awards & Official Selections
        </h3>

        <div className="w-[calc(100%+3rem)] md:w-[calc(100%+6rem)] -ml-6 md:-ml-12 mb-12 relative bg-transparent">
          <div className="flex w-full items-center gap-0 overflow-x-auto hide-scrollbar px-6 md:px-12">
            {[
              "/projects/official_selects_1_final.png",
              "/projects/bbt_laurels_final.png",
            ].map((src, i) => (
              <div key={i} className="shrink-0 w-[280vw] md:w-[130vw] flex items-center justify-center py-4">
                <Image 
                  src={src}
                  alt={`Festival Laurels Row ${i + 1}`}
                  width={2500}
                  height={400}
                  priority={true}
                  unoptimized={true}
                  className="w-full h-auto object-contain dark:invert transition-all"
                />
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col gap-8">
          {siteConfig.awards.map((award, idx) => (
            <div key={idx} className="flex flex-col border-b border-black/10 dark:border-white/15 pb-6 last:border-0 last:pb-0">
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-black/50 dark:text-white/50 mb-2 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black/20 dark:bg-white/30"></div>
                {award.status}
              </div>
              <h4 className="text-2xl md:text-3xl font-semibold tracking-wide uppercase leading-[1.1] mb-2 text-black dark:text-white transition-colors" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
                {award.title}
              </h4>
              <p className="text-[13px] leading-relaxed text-black/70 dark:text-white/70 font-medium max-w-sm">
                {award.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Small spacer to ensure the bottom navbar sits nicely */}
      <div className="w-full h-16 lg:h-0" />
    </div>
  )
}
