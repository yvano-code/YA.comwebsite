"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { siteConfig } from "@/lib/site-config"

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/)
  return match ? match[1] : null
}

function YouTubeBackdrop({
  ytId,
  image,
  title,
  isMuted,
  startTime = 0,
}: {
  ytId: string
  image: string
  title: string
  isMuted: boolean
  startTime?: number
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const updateSize = () => {
      const width = el.clientWidth
      const height = el.clientHeight
      if (!width || !height) return
      // Scale slightly (1.02x) to avoid 1px subpixel seams, maintaining 16:9 cover
      const targetW = Math.max(width, height * (16 / 9)) * 1.02
      const targetH = Math.max(height, width * (9 / 16)) * 1.02
      setSize({ w: Math.ceil(targetW), h: Math.ceil(targetH) })
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const win = iframeRef.current?.contentWindow
    if (!win) return
    win.postMessage(
      JSON.stringify({
        event: "command",
        func: isMuted ? "mute" : "unMute",
        args: [],
      }),
      "*"
    )
  }, [isMuted])

  const startParam = startTime > 0 ? `&start=${startTime}` : ""

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />
      <iframe
        ref={iframeRef}
        key={`${ytId}-${startTime}`}
        src={`https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&enablejsapi=1&controls=0&loop=1&playlist=${ytId}&modestbranding=1&rel=0&playsinline=1${startParam}`}
        title={title}
        allow="autoplay; encrypted-media"
        style={
          size
            ? { width: `${size.w}px`, height: `${size.h}px` }
            : { width: "100%", height: "100%" }
        }
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />
    </div>
  )
}

function VideoBackdrop({
  href,
  image,
  title,
  isPlaying = true,
  isMuted = true,
  startTime = 0,
}: {
  href: string
  image: string
  title: string
  isPlaying?: boolean
  isMuted?: boolean
  startTime?: number
}) {
  const [readyToPlay, setReadyToPlay] = useState(false)

  useEffect(() => {
    setReadyToPlay(false)
    if (!isPlaying) return
    const timer = setTimeout(() => setReadyToPlay(true), 1200)
    return () => clearTimeout(timer)
  }, [href, isPlaying])

  const isMp4 = href.toLowerCase().endsWith(".mp4")
  const ytId = getYouTubeId(href)

  return (
    <div className="relative w-full h-full overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />

      {readyToPlay && isMp4 && (
        <motion.video
          key={`${href}-${startTime}`}
          src={startTime > 0 ? `${href}#t=${startTime}` : href}
          poster={image}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          onLoadedMetadata={(e) => {
            if (startTime > 0) {
              e.currentTarget.currentTime = startTime
            }
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {readyToPlay && ytId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <YouTubeBackdrop
            ytId={ytId}
            image={image}
            title={title}
            isMuted={isMuted}
            startTime={startTime}
          />
        </motion.div>
      )}
    </div>
  )
}

const HERO_ORDER = ["moongazer", "bbb", "fafiella", "practically-magic", "chj"] as const

export function DesktopVideoHero() {
  const projects = [
    ...HERO_ORDER.map((id) =>
      siteConfig.projects.find((p) => p.colorway?.id === id)
    ).filter((p): p is (typeof siteConfig.projects)[number] => Boolean(p)),
    ...siteConfig.projects.filter(
      (p) => !HERO_ORDER.includes((p.colorway?.id ?? "") as (typeof HERO_ORDER)[number])
    ),
  ]
  const [heroIndex, setHeroIndex] = useState(0)
  const [heroMuted, setHeroMuted] = useState(true)
  const [playerProject, setPlayerProject] = useState<(typeof projects)[number] | null>(null)
  const [showPlayerInfo, setShowPlayerInfo] = useState(false)

  const heroItem = projects[heroIndex]
  const heroStartTime =
    heroItem.colorway?.id === "moongazer"
      ? 10
      : heroItem.colorway?.id === "fafiella"
      ? 71.5
      : 0

  const prevHero = () =>
    setHeroIndex((i) => (i - 1 + projects.length) % projects.length)
  const nextHero = () =>
    setHeroIndex((i) => (i + 1) % projects.length)

  return (
    <>
      <section
        className="hidden md:flex relative w-full h-[78vh] min-h-[540px] max-h-[860px] bg-neutral-950 text-white overflow-hidden items-end"
        style={{ fontFamily: "var(--font-manrope), sans-serif" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={heroItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            <VideoBackdrop
              href={heroItem.href}
              image={heroItem.image}
              title={heroItem.title}
              isPlaying={true}
              isMuted={heroMuted || Boolean(playerProject)}
              startTime={heroStartTime}
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent pointer-events-none" />

        {/* Left / Right Navigation Arrows */}
        <button
          type="button"
          onClick={prevHero}
          aria-label="Previous show"
          className="absolute left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/50 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-black/80 hover:border-white/40 transition-all cursor-pointer"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={nextHero}
          aria-label="Next show"
          className="absolute right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/50 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-black/80 hover:border-white/40 transition-all cursor-pointer"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>

        {/* Hero Content Overlay */}
        <div className="relative z-10 w-full px-12 lg:px-16 pb-12 lg:pb-14 flex items-end justify-between gap-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={heroItem.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl flex flex-col gap-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-black tracking-[0.2em] text-red-600 uppercase">YA.</span>
                <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-white/80">
                  {heroItem.category}
                </span>
              </div>

              <h1
                className="text-5xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.98] text-white"
                style={{ fontFamily: "var(--font-cinzel), serif" }}
              >
                {heroItem.title.split("|")[0].trim()}
              </h1>

              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setPlayerProject(heroItem)}
                  style={{ fontFamily: "var(--font-hanken-grotesk), sans-serif" }}
                  className="h-9 inline-flex items-center justify-center gap-2 px-5 rounded-[5px] bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.06)_100%)] text-white border border-white/25 border-t-white/45 backdrop-blur-md font-bold text-[11px] uppercase tracking-[0.22em] leading-none shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:border-white/50 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.3)_0%,rgba(255,255,255,0.1)_100%)] transition-all cursor-pointer"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span className="leading-none">Watch Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHeroMuted((m) => !m)}
                  aria-label={heroMuted ? "Unmute" : "Mute"}
                  title={heroMuted ? "Unmute" : "Mute"}
                  className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.06)_100%)] text-white border border-white/25 border-t-white/45 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:border-white/50 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.3)_0%,rgba(255,255,255,0.1)_100%)] transition-all cursor-pointer"
                >
                  {heroMuted ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  )}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Minimal Netflix-Style Progress Dots */}
          <div className="hidden lg:flex items-center gap-2 pb-2">
            {projects.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                aria-label={`Select ${item.title}`}
                onClick={() => setHeroIndex(idx)}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === heroIndex ? "w-8 bg-white" : "w-2.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Netflix-Style Fullscreen Video Player Modal */}
      <AnimatePresence>
        {playerProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col"
          >
            {/* Dedicated Top Player Bar (never overlaps video controls) */}
            <div className="relative z-20 shrink-0 px-6 py-4 bg-black/95 border-b border-white/10 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setPlayerProject(null)
                  setShowPlayerInfo(false)
                }}
                className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                <span>Back</span>
              </button>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
                    {playerProject.category}
                  </div>
                  <div className="text-base font-semibold text-white">
                    {playerProject.title.split("|")[0].trim()}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPlayerInfo((v) => !v)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    showPlayerInfo
                      ? "bg-white text-black font-semibold"
                      : "bg-white/10 hover:bg-white/20 text-white"
                  }`}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                  <span>Info</span>
                </button>
              </div>
            </div>

            {/* Fullscreen Player Content + Slide-Up/Side Info Drawer */}
            <div className="relative flex-1 min-h-0 w-full flex items-center justify-center bg-black">
              {playerProject.href.toLowerCase().endsWith(".mp4") ? (
                <video
                  src={playerProject.href}
                  poster={playerProject.image}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : getYouTubeId(playerProject.href) ? (
                <iframe
                  src={`https://www.youtube.com/embed/${getYouTubeId(playerProject.href)}?autoplay=1&controls=1&modestbranding=1&rel=0&playsinline=1`}
                  title={playerProject.title}
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                  className="w-full h-full"
                />
              ) : null}

              {/* Info Drawer */}
              <AnimatePresence>
                {showPlayerInfo && (
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 24 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="absolute bottom-6 right-6 z-30 w-full max-w-md rounded-2xl bg-neutral-950/90 backdrop-blur-xl border border-white/15 p-6 shadow-2xl text-white"
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
                          {playerProject.category}
                        </div>
                        <h3
                          className="text-2xl font-bold uppercase tracking-tight mt-0.5"
                          style={{ fontFamily: "var(--font-cinzel), serif" }}
                        >
                          {playerProject.title.split("|")[0].trim()}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowPlayerInfo(false)}
                        className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors cursor-pointer"
                        aria-label="Close info"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    {playerProject.subtitle && (
                      <p className="text-sm text-white/80 leading-relaxed mb-4">
                        {playerProject.subtitle.charAt(0).toUpperCase() +
                          playerProject.subtitle.slice(1).toLowerCase()}
                      </p>
                    )}

                    {playerProject.credits && playerProject.credits.length > 0 && (
                      <div className="border-t border-white/10 pt-3 grid grid-cols-2 gap-2.5 text-xs">
                        {playerProject.credits.map((c) => (
                          <div key={c.label}>
                            <div className="text-white/45 font-mono uppercase tracking-wider text-[10px]">
                              {c.label}
                            </div>
                            <div className="text-white/90 font-medium mt-0.5">
                              {c.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
