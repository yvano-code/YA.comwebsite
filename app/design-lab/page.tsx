"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Syne,
  Plus_Jakarta_Sans,
  Bebas_Neue,
  Anton,
  DM_Sans,
  Instrument_Serif,
  Space_Grotesk,
  Cinzel,
  Manrope,
  Archivo_Black,
  IBM_Plex_Sans,
  Cormorant_Garamond,
} from "next/font/google"
import { siteConfig } from "@/lib/site-config"
import { DesignLabContactOptions } from "@/components/design-lab-contact-options"
import { DesignLabDividerToggles } from "@/components/design-lab-divider-toggles"
import { DesignLabScrollControls } from "@/components/design-lab-scroll-controls"

const syne = Syne({ subsets: ["latin"], weight: ["700", "800"] })
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"] })
const bebasNeue = Bebas_Neue({ subsets: ["latin"], weight: "400" })
const anton = Anton({ subsets: ["latin"], weight: "400" })
const dmSans = DM_Sans({ subsets: ["latin"] })
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] })
const cinzel = Cinzel({ subsets: ["latin"], weight: ["600", "700"] })
const manrope = Manrope({ subsets: ["latin"] })
const archivoBlack = Archivo_Black({ subsets: ["latin"], weight: "400" })
const ibmPlexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] })
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] })

const FONT_PAIRINGS = [
  {
    id: "oswald-hanken",
    name: "01. Oswald + Hanken Grotesk",
    vibe: "Current Site Baseline — Condensed Cinematic & Editorial",
    displayLabel: "Oswald",
    bodyLabel: "Hanken Grotesk",
    displayFont: "var(--font-oswald), sans-serif",
    bodyFont: "var(--font-hanken-grotesk), sans-serif",
    note: "Tight vertical condensed headlines paired with crisp geometric copy.",
  },
  {
    id: "syne-jakarta",
    name: "02. Syne + Plus Jakarta Sans",
    vibe: "A24 / Film Festival Art-House — Expressive & Modern",
    displayLabel: "Syne (800)",
    bodyLabel: "Plus Jakarta Sans",
    displayFont: syne.style.fontFamily,
    bodyFont: plusJakarta.style.fontFamily,
    note: "Wide, sculptural display letterforms that feel distinctly indie-cinema and curated.",
  },
  {
    id: "bebas-inter",
    name: "03. Bebas Neue + Inter",
    vibe: "Movie Poster & Streaming Hero — Clean & Tall",
    displayLabel: "Bebas Neue",
    bodyLabel: "Inter",
    displayFont: bebasNeue.style.fontFamily,
    bodyFont: "sans-serif",
    note: "Tall all-caps theatrical proportions that maximize headline scale without heavy width.",
  },
  {
    id: "anton-dm",
    name: "04. Anton + DM Sans",
    vibe: "Heavy Commercial Punch — High-Impact Broadcast",
    displayLabel: "Anton",
    bodyLabel: "DM Sans",
    displayFont: anton.style.fontFamily,
    bodyFont: dmSans.style.fontFamily,
    note: "Bold, unapologetic display weight for titles paired with warm, readable body text.",
  },
  {
    id: "instrument-space",
    name: "05. Instrument Serif + Space Grotesk",
    vibe: "Editorial Couture — High-Contrast Serif + Technical Sans",
    displayLabel: "Instrument Serif",
    bodyLabel: "Space Grotesk",
    displayFont: instrumentSerif.style.fontFamily,
    bodyFont: spaceGrotesk.style.fontFamily,
    note: "Gallery-grade editorial elegance mixed with sharp studio metadata.",
  },
  {
    id: "cinzel-manrope",
    name: "06. Cinzel + Manrope",
    vibe: "Prestige Cinema — Classic Title Card & Contemporary UI",
    displayLabel: "Cinzel (700)",
    bodyLabel: "Manrope",
    displayFont: cinzel.style.fontFamily,
    bodyFont: manrope.style.fontFamily,
    note: "Carved theatrical authority for awards and filmography balanced by clean Manrope.",
  },
  {
    id: "archivo-plex",
    name: "07. Archivo Black + IBM Plex Sans",
    vibe: "Architectural & Documentary — Brutalist Precision",
    displayLabel: "Archivo Black",
    bodyLabel: "IBM Plex Sans",
    displayFont: archivoBlack.style.fontFamily,
    bodyFont: ibmPlexSans.style.fontFamily,
    note: "Strong geometric authority with documentary-style clarity in credits and bios.",
  },
  {
    id: "cormorant-outfit",
    name: "08. Cormorant Garamond + Outfit",
    vibe: "Luxury Arthouse — Refined Serif & Soft Geometric Sans",
    displayLabel: "Cormorant Garamond",
    bodyLabel: "Outfit",
    displayFont: cormorant.style.fontFamily,
    bodyFont: "var(--font-outfit), sans-serif",
    note: "High-editorial drama for section headers with light, modern Outfit body copy.",
  },
]

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/)
  return match ? match[1] : null
}

function YouTubeBackdrop({
  ytId,
  image,
  title,
  isMuted,
}: {
  ytId: string
  image: string
  title: string
  isMuted: boolean
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null)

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

  return (
    <div className="relative w-full h-full overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />
      <iframe
        ref={iframeRef}
        key={ytId}
        src={`https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&enablejsapi=1&controls=0&loop=1&playlist=${ytId}&modestbranding=1&rel=0&playsinline=1`}
        title={title}
        allow="autoplay; encrypted-media"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] min-w-full h-[56.25vw] min-h-full pointer-events-none"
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
}: {
  href: string
  image: string
  title: string
  isPlaying?: boolean
  isMuted?: boolean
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
          key={href}
          src={href}
          poster={image}
          autoPlay
          muted={isMuted}
          loop
          playsInline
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
          />
        </motion.div>
      )}
    </div>
  )
}

const SAMPLE_CREDITS = [
  {
    title: "MR. JANE AND FINCH",
    year: "2019",
    type: "Short",
    roles: ["Still Photographer"],
    image: "https://image.tmdb.org/t/p/w500/4dib2X6kM10ghIBuYGlXZ4oJCJk.jpg",
    summary:
      "Documentary portrait of 81-year-old community activist Winston LaRose as he runs for Toronto City Council in Jane and Finch.",
    affiliates: [
      { label: "IMDb", url: "https://www.imdb.com/title/tt9820806/" },
      { label: "CBC Docs", url: "https://www.cbc.ca/" },
    ],
  },
  {
    title: "#BLACK",
    year: "2019",
    type: "Short",
    roles: ["Writer & Director"],
    image: "/projects/black-bleed.png",
    summary:
      "Canadian Screen Award-winning short documentary exploring Black identity, community, and digital activism.",
    affiliates: [
      { label: "YouTube", url: "https://youtu.be/-xLbpc2JCGg" },
      { label: "Fabienne Colas", url: "https://fabiennecolas.org/" },
    ],
  },
  {
    title: "PROMISE ME",
    year: "2020",
    type: "Short",
    roles: ["Still Photographer"],
    image: "/projects/promise-me.webp",
    summary:
      "OYA Media Group original narrative short capturing an intimate portrait of memory, resilience, and family promises.",
    affiliates: [
      { label: "OYA Media Group", url: "https://www.oyamediagroup.com/original-content/promise-me" },
    ],
  },
  {
    title: "BEING BLACK IN TORONTO",
    year: "2020",
    type: "Series",
    roles: ["Writer & Director"],
    image: "/projects/bbit.webp",
    summary:
      "Canadian Screen Award-winning anthology series spotlighting emerging Black filmmakers across Toronto.",
    affiliates: [
      { label: "CBC Gem", url: "https://gem.cbc.ca/" },
      { label: "Fabienne Colas", url: "https://fabiennecolas.org/" },
    ],
  },
]

const ANIM_SAMPLES = [
  {
    title: "THE LEGACY AWARDS",
    year: "2023",
    type: "TV SPECIAL",
    roles: ["Director Trainee"],
    image: "https://image.tmdb.org/t/p/w500/p2QPebmMw6axMylPOJC3kIo8Phl.jpg",
    summary:
      "Annual national broadcast presented by The Black Academy celebrating Black Canadian talent across film, television, music, and culture.",
    affiliate: { label: "The Black Academy", url: "https://blackacademy.ca/the-legacy-awards/" },
  },
  {
    title: "DOUBLES",
    year: "2023",
    type: "FILM",
    roles: ["Still Photographer"],
    image: "/projects/DOUBLES.jpg",
    summary:
      "Feature film directed by Ian Harnarine exploring family, identity, and reconciliation between Trinidad and Toronto.",
    affiliate: { label: "Official Site", url: "https://www.doublesmovie.com" },
  },
  {
    title: "PROMISE ME",
    year: "2020",
    type: "SHORT",
    roles: ["Still Photographer"],
    image: "/projects/promise-me.webp",
    summary:
      "OYA Media Group original narrative short film capturing memory, resilience, and family promises.",
    affiliate: { label: "OYA Media Group", url: "https://www.oyamediagroup.com/original-content/promise-me" },
  },
  {
    title: "#BLACK",
    year: "2019",
    type: "SHORT",
    roles: ["Writer & Director"],
    image: "/projects/black-bleed.png",
    summary:
      "Canadian Screen Award-winning short documentary exploring Black identity, community, and digital activism.",
    affiliate: { label: "YouTube", url: "https://youtu.be/-xLbpc2JCGg" },
  },
]

export default function DesignLabPage() {
  const projects = siteConfig.projects
  const [activeTab, setActiveTab] = useState<"credits" | "fonts" | "players" | "buttons" | "contact" | "divider-toggle" | "scroll-controls">("scroll-controls")
  const [btnDemoMuted, setBtnDemoMuted] = useState<Record<string, boolean>>({})
  const [anim1Idx, setAnim1Idx] = useState<number | null>(0)
  const [anim2Idx, setAnim2Idx] = useState<number>(0)
  const [anim3Idx, setAnim3Idx] = useState<number>(0)
  const [anim4Idx, setAnim4Idx] = useState<number | null>(0)
  const [selectedCreditDrawer, setSelectedCreditDrawer] = useState<(typeof SAMPLE_CREDITS)[number] | null>(null)
  const [expandedCreditIndex, setExpandedCreditIndex] = useState<number>(0)
  const [previewLight, setPreviewLight] = useState(false)
  const [heroIndex, setHeroIndex] = useState(0)
  const [heroMuted, setHeroMuted] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)
  const [rowMuted, setRowMuted] = useState(true)
  const [playerProject, setPlayerProject] = useState<(typeof projects)[number] | null>(null)
  const [showPlayerInfo, setShowPlayerInfo] = useState(false)

  const heroItem = projects[heroIndex]
  const activeItem = projects[activeIndex]

  const prevHero = () =>
    setHeroIndex((i) => (i - 1 + projects.length) % projects.length)
  const nextHero = () =>
    setHeroIndex((i) => (i + 1) % projects.length)

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pb-28">
      {/* Design Lab Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-md">
        <div className="w-full px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-red-500 font-bold">
                Design Lab
              </span>
              <span className="text-white/20">/</span>
            </div>

            {/* Lab Section Tabs */}
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full p-1">
              <button
                type="button"
                onClick={() => setActiveTab("credits")}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "credits"
                    ? "bg-white text-black font-semibold"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Credits &amp; Affiliates (4)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("fonts")}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "fonts"
                    ? "bg-white text-black font-semibold"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Font Pairings (8)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("players")}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "players"
                    ? "bg-white text-black font-semibold"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Video Players
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("buttons")}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "buttons"
                    ? "bg-white text-black font-semibold"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Buttons (7)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("contact")}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "contact"
                    ? "bg-white text-black font-semibold"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Contact Sheet (4)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("divider-toggle")}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "divider-toggle"
                    ? "bg-white text-black font-semibold"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Divider + Theme (6)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("scroll-controls")}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "scroll-controls"
                    ? "bg-white text-black font-semibold"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Carousel Controls (6)
              </button>
            </div>
          </div>

          <nav className="flex items-center gap-3">
            <Link
              href="/"
              className="px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider bg-white text-black hover:bg-white/90 font-semibold transition-colors"
            >
              About Page
            </Link>
          </nav>
        </div>
      </header>

      {activeTab === "credits" ? (
        <section className="px-8 lg:px-12 pt-10 max-w-[1440px] mx-auto space-y-20">
          {/* 4 Card Animation Examples (Sample A Look) */}
          <div className="space-y-14 pb-14 border-b border-white/10">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
                Sample A — Card Animation Lab
              </p>
              <h1
                className="text-3xl lg:text-4xl font-semibold mt-1 uppercase"
                style={{ fontFamily: cinzel.style.fontFamily }}
              >
                4 Smooth Card Animation Approaches (Click Cards to Test)
              </h1>
            </div>

            {/* Animation 01: 60fps GPU Spring + Staggered Content Glide (No backdrop-blur lag) */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 font-bold">
                  Animation 01 — Butter Spring + Staggered Text Glide (GPU-optimized)
                </span>
                <p className="text-sm text-white/60 mt-1">
                  Removes heavy backdrop-blur repaints on the resizing frame so Safari animates at full 60fps, while the text glides in from the right.
                </p>
              </div>
              <div className="flex items-stretch gap-4 overflow-x-auto pb-2">
                {ANIM_SAMPLES.map((item, idx) => {
                  const isOpen = anim1Idx === idx
                  return (
                    <motion.div
                      key={`a1-${item.title}`}
                      initial={false}
                      animate={{ width: isOpen ? 680 : 260 }}
                      transition={{ type: "spring", stiffness: 220, damping: 28, mass: 0.85 }}
                      onClick={() => setAnim1Idx(isOpen ? null : idx)}
                      className="relative flex-none h-[380px] rounded-2xl overflow-hidden cursor-pointer bg-[#121318] border border-white/20 shadow-xl"
                      style={{ willChange: "width" }}
                    >
                      <div
                        className="absolute inset-y-0 left-0 w-[260px]"
                        style={
                          isOpen
                            ? {
                                maskImage: "linear-gradient(to right, black 0%, black 55%, rgba(0,0,0,0.4) 84%, transparent 100%)",
                                WebkitMaskImage: "linear-gradient(to right, black 0%, black 55%, rgba(0,0,0,0.4) 84%, transparent 100%)",
                              }
                            : undefined
                        }
                      >
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        {!isOpen && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-5 flex flex-col justify-between">
                            <div className="flex justify-between text-[10px] font-mono text-white/80">
                              <span>{item.year}</span>
                              <span>{item.type}</span>
                            </div>
                            <div>
                              <h4 className="text-lg font-bold uppercase text-white" style={{ fontFamily: cinzel.style.fontFamily }}>
                                {item.title}
                              </h4>
                            </div>
                          </div>
                        )}
                      </div>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 12 }}
                            transition={{ duration: 0.28, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-y-0 right-0 w-[410px] p-7 flex flex-col justify-between text-white"
                          >
                            <div>
                              <div className="flex justify-between text-[10px] font-mono text-white/50 mb-3">
                                <span>{item.year} • {item.type}</span>
                                <span className="text-red-500 font-bold">SELECTED CREDIT</span>
                              </div>
                              <h4 className="text-2xl font-bold uppercase" style={{ fontFamily: cinzel.style.fontFamily }}>
                                {item.title}
                              </h4>
                              <div className="text-[10px] font-bold tracking-widest text-white/60 uppercase mt-1">
                                Role: {item.roles.join(" & ")}
                              </div>
                              <p className="text-xs text-white/75 leading-relaxed mt-4">{item.summary}</p>
                            </div>
                            <div className="pt-3 border-t border-white/10">
                              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-[10px] font-bold uppercase tracking-wider">
                                {item.affiliate.label} ↗
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Animation 02: Fixed Spotlight Stage + Anchored Poster Strip (Zero Shifting) */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 font-bold">
                  Animation 02 — Anchored Spotlight Stage (Zero Card Shifting / Jumping)
                </span>
                <p className="text-sm text-white/60 mt-1">
                  Cards in the row stay locked in place (never jump left/right); clicking any poster smoothly crossfades the large Sample A Spotlight card.
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Spotlight Stage */}
                <div className="lg:col-span-7 relative h-[400px] rounded-2xl overflow-hidden bg-[#121318] border border-white/20 shadow-2xl">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`a2-stage-${ANIM_SAMPLES[anim2Idx].title}`}
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.01 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="relative w-full h-full flex"
                    >
                      <img
                        src={ANIM_SAMPLES[anim2Idx].image}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover blur-3xl scale-125 opacity-30 pointer-events-none"
                      />
                      <div
                        className="relative w-[48%] h-full shrink-0"
                        style={{
                          maskImage: "linear-gradient(to right, black 0%, black 58%, rgba(0,0,0,0.45) 85%, transparent 100%)",
                          WebkitMaskImage: "linear-gradient(to right, black 0%, black 58%, rgba(0,0,0,0.45) 85%, transparent 100%)",
                        }}
                      >
                        <img
                          src={ANIM_SAMPLES[anim2Idx].image}
                          alt={ANIM_SAMPLES[anim2Idx].title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="relative z-10 flex-1 -ml-6 p-8 flex flex-col justify-between text-white">
                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-white/50 mb-3">
                            <span>{ANIM_SAMPLES[anim2Idx].year} • {ANIM_SAMPLES[anim2Idx].type}</span>
                            <span className="text-red-500 font-bold">SELECTED CREDIT</span>
                          </div>
                          <h4 className="text-3xl font-bold uppercase" style={{ fontFamily: cinzel.style.fontFamily }}>
                            {ANIM_SAMPLES[anim2Idx].title}
                          </h4>
                          <div className="text-[11px] font-bold tracking-widest text-white/60 uppercase mt-1.5">
                            Role: {ANIM_SAMPLES[anim2Idx].roles.join(" & ")}
                          </div>
                          <p className="text-sm text-white/75 leading-relaxed mt-4">
                            {ANIM_SAMPLES[anim2Idx].summary}
                          </p>
                        </div>
                        <div className="pt-4 border-t border-white/15">
                          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-[11px] font-bold uppercase tracking-wider">
                            {ANIM_SAMPLES[anim2Idx].affiliate.label} ↗
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Anchored Poster Selector Strip */}
                <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                  {ANIM_SAMPLES.map((item, idx) => {
                    const isSelected = idx === anim2Idx
                    return (
                      <button
                        key={`a2-btn-${item.title}`}
                        type="button"
                        onClick={() => setAnim2Idx(idx)}
                        className={`relative rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                          isSelected
                            ? "border-white ring-2 ring-white/40 scale-[0.98]"
                            : "border-white/10 hover:border-white/40 opacity-75 hover:opacity-100"
                        }`}
                      >
                        <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                        <div className="relative z-10 h-full p-4 flex flex-col justify-end">
                          <div className="text-[9px] font-mono text-white/65">{item.year}</div>
                          <div className="text-sm font-bold uppercase text-white" style={{ fontFamily: cinzel.style.fontFamily }}>
                            {item.title}
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Animation 03: Balanced Accordion Flex-Grow (Container width stays 100% locked) */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 font-bold">
                  Animation 03 — Full-Width Flex Accordion (Zero Horizontal Shift)
                </span>
                <p className="text-sm text-white/60 mt-1">
                  All cards fill the full row width together; clicking one smoothly grows its flex share while its neighbors compress harmoniously.
                </p>
              </div>
              <div className="flex items-stretch gap-3 h-[380px] w-full">
                {ANIM_SAMPLES.map((item, idx) => {
                  const isOpen = anim3Idx === idx
                  return (
                    <div
                      key={`a3-${item.title}`}
                      onClick={() => setAnim3Idx(idx)}
                      style={{ flex: isOpen ? 3.2 : 1 }}
                      className="relative rounded-2xl overflow-hidden cursor-pointer bg-[#121318] border border-white/20 transition-[flex] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      <div
                        className="absolute inset-y-0 left-0 w-full max-w-[300px]"
                        style={
                          isOpen
                            ? {
                                maskImage: "linear-gradient(to right, black 0%, black 55%, rgba(0,0,0,0.4) 85%, transparent 100%)",
                                WebkitMaskImage: "linear-gradient(to right, black 0%, black 55%, rgba(0,0,0,0.4) 85%, transparent 100%)",
                              }
                            : undefined
                        }
                      >
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        {!isOpen && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent p-4 flex flex-col justify-end">
                            <h4 className="text-sm font-bold uppercase text-white leading-tight" style={{ fontFamily: cinzel.style.fontFamily }}>
                              {item.title}
                            </h4>
                          </div>
                        )}
                      </div>

                      <div
                        className={`absolute inset-y-0 right-0 w-[56%] p-7 flex flex-col justify-between text-white transition-opacity duration-300 ${
                          isOpen ? "opacity-100 delay-150" : "opacity-0 pointer-events-none"
                        }`}
                      >
                        <div>
                          <div className="text-[10px] font-mono text-white/50 mb-2">{item.year} • {item.type}</div>
                          <h4 className="text-2xl font-bold uppercase" style={{ fontFamily: cinzel.style.fontFamily }}>
                            {item.title}
                          </h4>
                          <div className="text-[10px] font-bold tracking-widest text-white/60 uppercase mt-1">
                            Role: {item.roles.join(" & ")}
                          </div>
                          <p className="text-xs text-white/75 leading-relaxed mt-4">{item.summary}</p>
                        </div>
                        <div className="pt-3 border-t border-white/10">
                          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-[10px] font-bold uppercase tracking-wider">
                            {item.affiliate.label} ↗
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Animation 04: Card Flip / Cross-Dissolve In-Place (Zero Width Resize) */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 font-bold">
                  Animation 04 — In-Place Reveal (Click Card to Dissolve Poster → Info, Zero Shifting)
                </span>
                <p className="text-sm text-white/60 mt-1">
                  Keeps every card at its exact original wide poster size so neighbors never move; clicking smoothly dissolves the poster into a frosted detail view.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {ANIM_SAMPLES.map((item, idx) => {
                  const isOpen = anim4Idx === idx
                  return (
                    <div
                      key={`a4-${item.title}`}
                      onClick={() => setAnim4Idx(isOpen ? null : idx)}
                      className="relative h-[400px] rounded-2xl overflow-hidden cursor-pointer bg-[#121318] border border-white/20 shadow-xl"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                          isOpen ? "scale-110 blur-xl opacity-30" : "scale-100 opacity-85"
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/15" />

                      <AnimatePresence mode="wait">
                        {!isOpen ? (
                          <motion.div
                            key="front"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="relative z-10 h-full p-6 flex flex-col justify-between text-white"
                          >
                            <div className="flex justify-between text-[10px] font-mono text-white/80">
                              <span>{item.year}</span>
                              <span className="px-2.5 py-0.5 rounded-full border border-white/25 bg-black/30">{item.type}</span>
                            </div>
                            <div>
                              <div className="w-full h-[1px] bg-white/20 mb-3" />
                              <h4 className="text-xl font-bold uppercase text-white" style={{ fontFamily: cinzel.style.fontFamily }}>
                                {item.title}
                              </h4>
                              <div className="text-[10px] font-bold tracking-widest text-white/65 uppercase mt-1">
                                {item.roles.join(" & ")}
                              </div>
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="back"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="relative z-10 h-full p-6 flex flex-col justify-between text-white"
                          >
                            <div>
                              <div className="flex justify-between text-[10px] font-mono text-white/55 mb-2">
                                <span>{item.year} • {item.type}</span>
                                <span className="text-red-500 font-bold">✕ CLOSE</span>
                              </div>
                              <h4 className="text-2xl font-bold uppercase" style={{ fontFamily: cinzel.style.fontFamily }}>
                                {item.title}
                              </h4>
                              <div className="text-[10px] font-bold tracking-widest text-white/65 uppercase mt-1">
                                Role: {item.roles.join(" & ")}
                              </div>
                              <p className="text-xs text-white/80 leading-relaxed mt-4">{item.summary}</p>
                            </div>
                            <div className="pt-3 border-t border-white/15">
                              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-[10px] font-bold uppercase tracking-wider">
                                {item.affiliate.label} ↗
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Card Image Fade Samples (Fixing the vertical seam) */}
          <div className="space-y-8 pb-12 border-b border-white/10">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
                Concept 04 — Edge Transition Fix
              </p>
              <h1
                className="text-3xl lg:text-4xl font-semibold mt-1 uppercase"
                style={{ fontFamily: cinzel.style.fontFamily }}
              >
                4 Ways to Eliminate the Hard Vertical Seam
              </h1>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {/* Sample A: CSS Mask Dissolve over Unified Full-Card Glow */}
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-white/70">
                  Sample A — Mask Dissolve into Unified Ambient Glow (Zero Seam)
                </div>
                <div className="relative h-[460px] rounded-2xl overflow-hidden bg-[#121318] border border-white/20 shadow-2xl flex">
                  {/* Unified full-card ambient blur */}
                  <img
                    src="/projects/promise-me.webp"
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover blur-3xl scale-125 opacity-35 pointer-events-none"
                  />
                  {/* Left Poster with smooth right-edge CSS mask */}
                  <div
                    className="relative w-[52%] h-full shrink-0"
                    style={{
                      maskImage: "linear-gradient(to right, black 0%, black 60%, rgba(0,0,0,0.45) 84%, transparent 100%)",
                      WebkitMaskImage: "linear-gradient(to right, black 0%, black 60%, rgba(0,0,0,0.45) 84%, transparent 100%)",
                    }}
                  >
                    <img
                      src="/projects/promise-me.webp"
                      alt="Promise Me"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Right Info */}
                  <div className="relative z-10 flex-1 -ml-8 p-8 flex flex-col justify-between text-white">
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-white/55 mb-3">
                        <span>2020 • SHORT</span>
                        <span className="text-red-500 font-bold">Selected Credit</span>
                      </div>
                      <h4 className="text-3xl font-bold uppercase leading-tight" style={{ fontFamily: cinzel.style.fontFamily }}>
                        PROMISE ME
                      </h4>
                      <div className="text-[11px] font-bold tracking-[0.16em] text-white/65 uppercase mt-2">
                        Role: Still Photographer
                      </div>
                      <p className="text-sm text-white/75 leading-relaxed mt-4">
                        OYA Media Group original narrative short film capturing memory, resilience, and family promises.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/15">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-[11px] font-bold uppercase tracking-wider">
                        OYA Media Group ↗
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sample B: Framed Inset Poster inside Full-Bleed Blur */}
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-white/70">
                  Sample B — Criterion / Apple TV+ Framed Inset Poster
                </div>
                <div className="relative h-[460px] rounded-2xl overflow-hidden bg-[#121318] border border-white/20 shadow-2xl flex items-center p-5 gap-6">
                  <img
                    src="/projects/DOUBLES.jpg"
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover blur-3xl scale-125 opacity-30 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-black/35 pointer-events-none" />
                  <div className="relative z-10 w-[44%] h-full rounded-xl overflow-hidden shadow-2xl border border-white/15 shrink-0">
                    <img
                      src="/projects/DOUBLES.jpg"
                      alt="Doubles"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="relative z-10 flex-1 h-full py-4 pr-3 flex flex-col justify-between text-white">
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-white/55 mb-3">
                        <span>2023 • FILM</span>
                        <span className="text-red-500 font-bold">Selected Credit</span>
                      </div>
                      <h4 className="text-3xl font-bold uppercase leading-tight" style={{ fontFamily: cinzel.style.fontFamily }}>
                        DOUBLES
                      </h4>
                      <div className="text-[11px] font-bold tracking-[0.16em] text-white/65 uppercase mt-2">
                        Role: Still Photographer
                      </div>
                      <p className="text-sm text-white/75 leading-relaxed mt-4">
                        Feature film directed by Ian Harnarine exploring family, identity, and reconciliation between Trinidad and Toronto.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/15">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-[11px] font-bold uppercase tracking-wider">
                        Official Site ↗
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sample C: Wide Overlap Bleed into Gradient */}
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-white/70">
                  Sample C — Wide Artwork Bleed Behind Text (Deep Gradient)
                </div>
                <div className="relative h-[460px] rounded-2xl overflow-hidden bg-[#0e0f14] border border-white/20 shadow-2xl flex justify-end">
                  <div
                    className="absolute inset-y-0 left-0 w-[68%]"
                    style={{
                      maskImage: "linear-gradient(to right, black 0%, black 42%, rgba(0,0,0,0.35) 78%, transparent 100%)",
                      WebkitMaskImage: "linear-gradient(to right, black 0%, black 42%, rgba(0,0,0,0.35) 78%, transparent 100%)",
                    }}
                  >
                    <img
                      src="/projects/promise-me.webp"
                      alt="Promise Me"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="relative z-10 w-[56%] h-full p-8 flex flex-col justify-between text-white bg-gradient-to-r from-transparent via-[#0e0f14]/75 to-[#0e0f14]">
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-white/55 mb-3">
                        <span>2020 • SHORT</span>
                        <span className="text-red-500 font-bold">Selected Credit</span>
                      </div>
                      <h4 className="text-3xl font-bold uppercase leading-tight" style={{ fontFamily: cinzel.style.fontFamily }}>
                        PROMISE ME
                      </h4>
                      <div className="text-[11px] font-bold tracking-[0.16em] text-white/65 uppercase mt-2">
                        Role: Still Photographer
                      </div>
                      <p className="text-sm text-white/75 leading-relaxed mt-4">
                        OYA Media Group original narrative short film capturing memory, resilience, and family promises.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/15">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-[11px] font-bold uppercase tracking-wider">
                        OYA Media Group ↗
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sample D: Frosted Glass Overlay Sweep */}
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-white/70">
                  Sample D — Frosted Glass Veil Across Full Poster
                </div>
                <div className="relative h-[460px] rounded-2xl overflow-hidden bg-[#121318] border border-white/20 shadow-2xl flex justify-end">
                  <img
                    src="/projects/DOUBLES.jpg"
                    alt="Doubles"
                    className="absolute inset-y-0 left-0 w-[62%] h-full object-cover"
                  />
                  {/* Smooth frosted glass sheet with masked left edge */}
                  <div
                    className="relative z-10 w-[68%] h-full backdrop-blur-2xl bg-[#121318]/80 flex flex-col justify-between p-8 pl-20 text-white"
                    style={{
                      maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 22%, black 38%, black 100%)",
                      WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 22%, black 38%, black 100%)",
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-white/55 mb-3">
                        <span>2023 • FILM</span>
                        <span className="text-red-500 font-bold">Selected Credit</span>
                      </div>
                      <h4 className="text-3xl font-bold uppercase leading-tight" style={{ fontFamily: cinzel.style.fontFamily }}>
                        DOUBLES
                      </h4>
                      <div className="text-[11px] font-bold tracking-[0.16em] text-white/65 uppercase mt-2">
                        Role: Still Photographer
                      </div>
                      <p className="text-sm text-white/75 leading-relaxed mt-4">
                        Feature film directed by Ian Harnarine exploring family, identity, and reconciliation between Trinidad and Toronto.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/15">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-[11px] font-bold uppercase tracking-wider">
                        Official Site ↗
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pb-6 border-b border-white/10">
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-white/50">
              Credits &amp; Filmography UX Exploration
            </p>
            <h1
              className="text-3xl lg:text-4xl font-semibold mt-1 uppercase"
              style={{ fontFamily: cinzel.style.fontFamily }}
            >
              4 Ways to Display Affiliate Links &amp; Project Context
            </h1>
          </div>

          {/* IDEA 1: Hover Reveal Tray inside Card */}
          <div className="space-y-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 font-bold">
                Concept 01 — Hover Reveal Tray (Minimalist)
              </span>
              <p className="text-sm text-white/60 mt-1">
                Posters stay completely clean at rest. Hovering a card smoothly reveals a glass context summary and affiliate link pills.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {SAMPLE_CREDITS.map((credit) => (
                <div
                  key={`c1-${credit.title}`}
                  className="group relative h-[430px] rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 shadow-xl"
                >
                  <img
                    src={credit.image}
                    alt={credit.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-45 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20" />

                  <div className="relative z-10 h-full p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="text-white/80 font-mono tracking-widest text-xs font-bold">
                        {credit.year}
                      </span>
                      <span className="px-3 py-1 text-[9px] font-bold tracking-widest text-white/90 border border-white/20 rounded-full uppercase backdrop-blur-md bg-black/30">
                        {credit.type}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h4
                          className="text-2xl font-bold text-white uppercase leading-tight"
                          style={{ fontFamily: cinzel.style.fontFamily }}
                        >
                          {credit.title}
                        </h4>
                        <div className="text-[10px] font-bold tracking-[0.15em] text-white/60 uppercase mt-1">
                          {credit.roles.join(" & ")}
                        </div>
                      </div>

                      {/* Slides up on hover */}
                      <div className="max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 overflow-hidden transition-all duration-300 space-y-3">
                        <p className="text-xs text-white/75 leading-relaxed line-clamp-3">
                          {credit.summary}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {credit.affiliates.map((aff) => (
                            <a
                              key={aff.label}
                              href={aff.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-black text-[10px] font-bold uppercase tracking-wider hover:bg-white/90 transition-colors"
                            >
                              <span>{aff.label}</span>
                              <span>↗</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* IDEA 2: Click-to-Open Detail Modal / Drawer */}
          <div className="space-y-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 font-bold">
                Concept 02 — Click Card for Project Detail Drawer (Interactive)
              </span>
              <p className="text-sm text-white/60 mt-1">
                Clean subtle indicator badge on the card; clicking any card opens a frosted detail sheet with full role context and affiliate links.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {SAMPLE_CREDITS.map((credit) => (
                <button
                  key={`c2-${credit.title}`}
                  type="button"
                  onClick={() => setSelectedCreditDrawer(credit)}
                  className="group relative h-[430px] rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 hover:border-white/40 text-left shadow-xl transition-all cursor-pointer"
                >
                  <img
                    src={credit.image}
                    alt={credit.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />

                  <div className="relative z-10 h-full p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                      <span className="text-white/80 font-mono tracking-widest text-xs font-bold">
                        {credit.year}
                      </span>
                      <span className="px-3 py-1 text-[9px] font-bold tracking-widest text-white border border-white/25 rounded-full uppercase backdrop-blur-md bg-white/10 group-hover:bg-white group-hover:text-black transition-colors">
                        View Work + Links
                      </span>
                    </div>

                    <div>
                      <h4
                        className="text-2xl font-bold text-white uppercase leading-tight"
                        style={{ fontFamily: cinzel.style.fontFamily }}
                      >
                        {credit.title}
                      </h4>
                      <div className="text-[10px] font-bold tracking-[0.15em] text-white/60 uppercase mt-1">
                        {credit.roles.join(" & ")}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* IDEA 3: Always-Visible Editorial Affiliate Strip */}
          <div className="space-y-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 font-bold">
                Concept 03 — Dedicated Affiliate Strip Below Each Poster
              </span>
              <p className="text-sm text-white/60 mt-1">
                Zero hidden interactions — a crisp dark glass bar below the poster displays a one-line context tag and direct affiliate links.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {SAMPLE_CREDITS.map((credit) => (
                <div
                  key={`c3-${credit.title}`}
                  className="rounded-2xl overflow-hidden bg-[#121318] border border-white/10 flex flex-col shadow-xl"
                >
                  <div className="relative h-[320px] overflow-hidden">
                    <img
                      src={credit.image}
                      alt={credit.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121318] via-black/40 to-transparent" />
                    <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <span className="text-white/80 font-mono text-xs font-bold">{credit.year}</span>
                        <span className="px-2.5 py-1 text-[9px] font-bold tracking-widest text-white/90 border border-white/20 rounded-full uppercase bg-black/30">
                          {credit.type}
                        </span>
                      </div>
                      <div>
                        <h4
                          className="text-xl font-bold text-white uppercase leading-tight"
                          style={{ fontFamily: cinzel.style.fontFamily }}
                        >
                          {credit.title}
                        </h4>
                        <div className="text-[10px] font-bold tracking-[0.15em] text-white/60 uppercase mt-1">
                          {credit.roles.join(" & ")}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Always-visible Affiliate & Context Footer */}
                  <div className="p-4 pt-2 border-t border-white/10 flex flex-col justify-between flex-1 gap-3">
                    <p className="text-xs text-white/65 leading-relaxed line-clamp-2">
                      {credit.summary}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {credit.affiliates.map((aff) => (
                        <a
                          key={aff.label}
                          href={aff.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-black text-[10px] font-mono uppercase tracking-wider text-white/90 transition-colors"
                        >
                          <span>{aff.label}</span>
                          <span>↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* IDEA 4: Horizontal Expandable Spotlight Card */}
          <div className="space-y-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 font-bold">
                Concept 04 — Expandable Split Spotlight Row (Click any card)
              </span>
              <p className="text-sm text-white/60 mt-1">
                Matches the Netflix expandable row feel: clicking a credit widens it into a 2-column card with the poster on the left and full project context + affiliate links on the right.
              </p>
            </div>

            <div className="flex items-stretch gap-4 overflow-x-auto pb-3">
              {SAMPLE_CREDITS.map((credit, idx) => {
                const isExpanded = idx === expandedCreditIndex
                return (
                  <motion.div
                    key={`c4-${credit.title}`}
                    layout
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    onClick={() => setExpandedCreditIndex(idx)}
                    className={`relative flex-none h-[380px] rounded-2xl overflow-hidden border cursor-pointer bg-[#121318] ${
                      isExpanded
                        ? "w-[680px] border-white/50 shadow-2xl flex"
                        : "w-[230px] border-white/10 hover:border-white/35"
                    }`}
                  >
                    {isExpanded ? (
                      <>
                        <div className="relative w-[46%] h-full shrink-0">
                          <img
                            src={credit.image}
                            alt={credit.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#121318]" />
                        </div>
                        <div className="flex-1 p-7 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/50 mb-3">
                              <span>{credit.year} • {credit.type}</span>
                              <span className="text-red-500 font-bold">Selected Credit</span>
                            </div>
                            <h4
                              className="text-3xl font-bold text-white uppercase leading-tight"
                              style={{ fontFamily: cinzel.style.fontFamily }}
                            >
                              {credit.title}
                            </h4>
                            <div className="text-xs font-bold tracking-[0.15em] text-white/65 uppercase mt-1.5">
                              Role: {credit.roles.join(" & ")}
                            </div>
                            <p className="text-sm text-white/75 leading-relaxed mt-4">
                              {credit.summary}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2.5">
                            {credit.affiliates.map((aff) => (
                              <a
                                key={aff.label}
                                href={aff.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-colors"
                              >
                                <span>{aff.label}</span>
                                <span>↗</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <img
                          src={credit.image}
                          alt={credit.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-65"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                        <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                          <span className="text-xs font-mono text-white/80 font-bold">{credit.year}</span>
                          <div>
                            <h4
                              className="text-xl font-bold text-white uppercase leading-tight"
                              style={{ fontFamily: cinzel.style.fontFamily }}
                            >
                              {credit.title}
                            </h4>
                            <div className="text-[10px] font-bold tracking-widest text-white/60 uppercase mt-1">
                              {credit.roles.join(" & ")}
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      ) : activeTab === "fonts" ? (
        <section className="px-8 lg:px-12 pt-10 max-w-[1440px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-white/10">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-white/50">
                Typography Exploration — Display + Body Pairings
              </p>
              <h1 className="text-3xl font-semibold mt-1">
                8 Alternative Font Pairings for Yvano Antonio
              </h1>
            </div>

            <button
              type="button"
              onClick={() => setPreviewLight((v) => !v)}
              className="px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border border-white/20 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              {previewLight ? "Preview on Dark Mode" : "Preview on Light Mode"}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 pt-8">
            {FONT_PAIRINGS.map((pair) => (
              <div
                key={pair.id}
                className={`rounded-2xl border p-8 lg:p-10 transition-colors ${
                  previewLight
                    ? "bg-[#f8f7f5] text-black border-black/10"
                    : "bg-[#121318] text-white border-white/10"
                }`}
              >
                {/* Meta Header */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b ${
                    previewLight ? "border-black/10" : "border-white/10"
                  }`}
                >
                  <div>
                    <div className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 font-bold">
                      {pair.name}
                    </div>
                    <div
                      className={`text-sm mt-1 ${
                        previewLight ? "text-black/60" : "text-white/60"
                      }`}
                    >
                      {pair.vibe} — {pair.note}
                    </div>
                  </div>
                  <div
                    className={`flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider ${
                      previewLight ? "text-black/50" : "text-white/50"
                    }`}
                  >
                    <span
                      className={`px-3 py-1 rounded-full border ${
                        previewLight ? "border-black/15" : "border-white/15"
                      }`}
                    >
                      Display: {pair.displayLabel}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full border ${
                        previewLight ? "border-black/15" : "border-white/15"
                      }`}
                    >
                      Body: {pair.bodyLabel}
                    </span>
                  </div>
                </div>

                {/* Live Site Specimen Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Hero & Section Heading */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-red-500 font-bold mb-2">
                        YA. LIVE BROADCAST | LIMITED SERIES
                      </div>
                      <h2
                        className="text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[0.96]"
                        style={{ fontFamily: pair.displayFont }}
                      >
                        CLUBHOUSE JAMZ
                      </h2>
                    </div>

                    <div
                      className={`pt-4 border-t ${
                        previewLight ? "border-black/10" : "border-white/10"
                      }`}
                    >
                      <h3
                        className="text-3xl lg:text-4xl font-semibold uppercase tracking-wide leading-[1.1]"
                        style={{ fontFamily: pair.displayFont }}
                      >
                        AWARDS &amp; OFFICIAL SELECTIONS
                      </h3>
                    </div>
                  </div>

                  {/* Right: Award Card + Body Copy Specimen */}
                  <div
                    className={`lg:col-span-5 lg:border-l lg:pl-8 space-y-4 ${
                      previewLight ? "border-black/10" : "border-white/10"
                    }`}
                    style={{ fontFamily: pair.bodyFont }}
                  >
                    <div
                      className={`text-[10px] font-bold tracking-[0.2em] uppercase flex items-center gap-2 ${
                        previewLight ? "text-black/50" : "text-white/50"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          previewLight ? "bg-black/30" : "bg-white/30"
                        }`}
                      />
                      WINNER
                    </div>

                    <h4
                      className="text-2xl font-semibold uppercase tracking-wide leading-[1.1]"
                      style={{ fontFamily: pair.displayFont }}
                    >
                      CANADIAN SCREEN AWARD (2021)
                    </h4>

                    <p
                      className={`text-sm leading-relaxed ${
                        previewLight ? "text-black/75" : "text-white/75"
                      }`}
                    >
                      In a world where absurdity and reality constantly collide, three Black twenty-somethings navigate their identity and personal chaos with sharp humour and surreal twists.
                    </p>

                    <div
                      className={`pt-2 flex items-center gap-4 text-[11px] uppercase tracking-[0.18em] font-semibold ${
                        previewLight ? "text-black/55" : "text-white/55"
                      }`}
                    >
                      <span>Director: Yvano Antonio</span>
                      <span>•</span>
                      <span>Toronto, Canada</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : activeTab === "players" ? (
        <>
          {/* STYLE 1: Edge-to-Edge Hero with Live Video & Show Navigation */}
          <section className="pt-10">
            <div className="px-8 pb-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-white/50">
                  Sample 01 — Edge-to-Edge Hero + Show Navigation
                </p>
                <h2 className="text-xl font-semibold mt-1">
                  Full-Bleed Edge-to-Edge Hero
                </h2>
              </div>
              <span className="text-xs font-mono text-white/40">
                {heroIndex + 1} / {projects.length} • Live Video Preview
              </span>
            </div>

            <div className="relative w-full h-[74vh] min-h-[540px] max-h-[820px] bg-neutral-950 text-white overflow-hidden flex items-end border-y border-white/10">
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
                      className="text-5xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-white"
                      style={{ fontFamily: "var(--font-oswald), sans-serif" }}
                    >
                      {heroItem.title.split("|")[0].trim()}
                    </h1>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setPlayerProject(heroItem)}
                        className="flex items-center gap-2.5 px-7 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-white/90 transition-colors cursor-pointer"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        <span>Watch Full</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setHeroMuted((m) => !m)}
                        className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/20 text-white font-semibold text-sm backdrop-blur-md hover:bg-white/30 transition-colors cursor-pointer"
                      >
                        <span>{heroMuted ? "Unmute" : "Mute"}</span>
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
            </div>
          </section>

          {/* STYLE 2: Larger, Taller, Wider Netflix Expandable Row */}
          <section className="pt-20">
            <div className="px-8 pb-6 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-white/50">
                  Sample 02 — Netflix Expandable Row Style
                </p>
                <h2 className="text-xl font-semibold mt-1">
                  Large 16:9 Live Video Preview + Poster Row (Click any card to expand)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setRowMuted((m) => !m)}
                className="px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                {rowMuted ? "Unmute Row" : "Mute Row"}
              </button>
            </div>

            <div className="w-full bg-[#111111] border-y border-white/10 px-8 lg:px-12 py-10">
              <div className="text-base font-semibold text-white/95 mb-5">
                Featured &amp; Selected Works
              </div>

              <div className="flex items-stretch gap-5 overflow-x-auto pb-3">
                {projects.map((item, idx) => {
                  const isActive = idx === activeIndex
                  const shortTitle = item.title.split("|")[0].trim()

                  return (
                    <motion.div
                      key={item.title}
                      layout
                      transition={{ type: "spring", stiffness: 260, damping: 28 }}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative flex-none h-[400px] xl:h-[450px] rounded-xl overflow-hidden cursor-pointer bg-neutral-900 ${
                        isActive
                          ? "w-[700px] xl:w-[800px] border-2 border-white/85 shadow-2xl"
                          : "w-[250px] xl:w-[275px] border border-white/10 hover:border-white/50"
                      }`}
                    >
                      {isActive ? (
                        <VideoBackdrop
                          href={item.href}
                          image={item.image}
                          title={shortTitle}
                          isPlaying={true}
                          isMuted={rowMuted || Boolean(playerProject)}
                        />
                      ) : (
                        <img
                          src={item.image}
                          alt={shortTitle}
                          className="w-full h-full object-cover opacity-85 hover:opacity-100 transition-opacity"
                        />
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent pointer-events-none" />

                      {isActive ? (
                        <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4 pointer-events-none">
                          <div>
                            <div className="text-[11px] font-bold tracking-[0.2em] text-red-500 uppercase mb-1.5">
                              {item.category}
                            </div>
                            <div
                              className="text-4xl xl:text-5xl font-bold uppercase tracking-tight leading-none"
                              style={{ fontFamily: "var(--font-oswald), sans-serif" }}
                            >
                              {shortTitle}
                            </div>
                          </div>

                          <span className="px-3 py-1.5 rounded-md bg-black/70 border border-white/20 text-xs font-medium text-white/90">
                            Playing Preview
                          </span>
                        </div>
                      ) : (
                        <div className="absolute inset-0 p-5 flex flex-col justify-between pointer-events-none">
                          <span className="text-[11px] font-black tracking-[0.2em] text-red-500 uppercase">
                            YA.
                          </span>
                          <div>
                            <div className="text-[10px] font-mono uppercase tracking-widest text-white/70 mb-1.5">
                              {item.category}
                            </div>
                            <div
                              className="text-2xl font-bold uppercase leading-tight text-white"
                              style={{ fontFamily: "var(--font-oswald), sans-serif" }}
                            >
                              {shortTitle}
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.title}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="mt-5 max-w-[760px]"
                >
                  <div className="text-base font-semibold text-white/95">
                    {activeItem.category}
                  </div>
                  {activeItem.subtitle && (
                    <p className="text-sm text-white/65 mt-1.5 leading-relaxed">
                      {activeItem.subtitle}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        </>
      ) : activeTab === "contact" ? (
        <DesignLabContactOptions />
      ) : activeTab === "divider-toggle" ? (
        <DesignLabDividerToggles />
      ) : activeTab === "scroll-controls" ? (
        <DesignLabScrollControls />
      ) : (
        <section className="max-w-6xl mx-auto px-8 pt-12 space-y-10">
          <div className="border-b border-white/10 pb-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
              Hero Action Controls
            </p>
            <h1 className="text-3xl font-bold tracking-tight mt-1" style={{ fontFamily: cinzel.style.fontFamily }}>
              Watch Now + Audio Icon Button Options
            </h1>
            <p className="text-sm text-white/60 mt-2">
              Six pairings for the hero video player controls. Click any audio icon to test its muted / unmuted state.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Option 0 — Netflix Billboard Reference */}
            <div className="md:col-span-2 rounded-2xl border border-white/15 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 p-8 flex flex-col justify-between gap-8 relative overflow-hidden">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-500 font-bold">
                    Netflix Billboard Layout
                  </div>
                  <h3 className="text-lg font-semibold mt-1">
                    4px-Rounded White Action + Separated Right-Aligned Audio Ring
                  </h3>
                  <p className="text-xs text-white/55 mt-1">
                    Primary &ldquo;Watch Now&rdquo; (and optional &ldquo;More Info&rdquo;) sit on the bottom-left with a crisp 4px radius; the thin-bordered Mute/Unmute circle sits on the bottom-right above the progress dots.
                  </p>
                </div>
              </div>

              {/* Simulated Hero Bottom Bar */}
              <div className="w-full rounded-xl border border-white/10 bg-black/60 px-8 py-7 flex items-end justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black tracking-[0.2em] text-red-600 uppercase">YA.</span>
                    <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-white/75">Short Film</span>
                  </div>
                  <div className="text-3xl font-bold uppercase tracking-tight text-white" style={{ fontFamily: cinzel.style.fontFamily }}>
                    Moongazer
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      className="flex items-center gap-2.5 px-6 py-2.5 rounded-[4px] bg-white text-black font-semibold text-[15px] hover:bg-white/75 transition-colors cursor-pointer"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      <span>Watch Now</span>
                    </button>
                    <button
                      type="button"
                      className="flex items-center gap-2 px-6 py-2.5 rounded-[4px] bg-[#6d6d6e]/70 text-white font-semibold text-[15px] hover:bg-[#6d6d6e]/40 transition-colors cursor-pointer"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 16v-4M12 8h.01" />
                      </svg>
                      <span>More Info</span>
                    </button>
                  </div>
                </div>

                {/* Right side: Netflix-style thin-ringed Mute/Unmute + Progress Dots */}
                <div className="flex flex-col items-end gap-5">
                  <button
                    type="button"
                    onClick={() => setBtnDemoMuted((s) => ({ ...s, netflix: !s.netflix }))}
                    aria-label={btnDemoMuted.netflix === false ? "Mute" : "Unmute"}
                    title={btnDemoMuted.netflix === false ? "Mute" : "Unmute"}
                    className="w-10 h-10 rounded-full border border-white/70 bg-black/25 hover:bg-white/10 text-white transition-colors flex items-center justify-center cursor-pointer"
                  >
                    {btnDemoMuted.netflix === false ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 5L6 9H2v6h4l5 4V5z" />
                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 5L6 9H2v6h4l5 4V5z" />
                        <line x1="23" y1="9" x2="17" y2="15" />
                        <line x1="17" y1="9" x2="23" y2="15" />
                      </svg>
                    )}
                  </button>
                  <div className="flex items-center gap-2">
                    <span className="h-1 w-8 rounded-full bg-white" />
                    <span className="h-1 w-2.5 rounded-full bg-white/30" />
                    <span className="h-1 w-2.5 rounded-full bg-white/30" />
                    <span className="h-1 w-2.5 rounded-full bg-white/30" />
                  </div>
                </div>
              </div>
            </div>

            {/* Option 1 */}
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/45">
                  Option 01 — Current Baseline
                </div>
                <h3 className="text-lg font-semibold mt-1">Solid White Pill + Frosted Circle</h3>
                <p className="text-xs text-white/55 mt-1">High-contrast primary pill paired with a translucent circular audio toggle.</p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  className="flex items-center gap-2.5 px-7 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-white/90 transition-colors cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span>Watch Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBtnDemoMuted((s) => ({ ...s, opt1: !s.opt1 }))}
                  aria-label={btnDemoMuted.opt1 === false ? "Mute" : "Unmute"}
                  className="w-11 h-11 rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white/30 transition-colors flex items-center justify-center cursor-pointer"
                >
                  {btnDemoMuted.opt1 === false ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Option 2 */}
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/45">
                  Option 02 — Liquid Glass
                </div>
                <h3 className="text-lg font-semibold mt-1">Smoked Glass Pill + Hairline Ring</h3>
                <p className="text-xs text-white/55 mt-1">Lets the film bleed through both controls with a crisp 1px specular border.</p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  className="flex items-center gap-2.5 px-7 py-3 rounded-full bg-white/12 text-white border border-white/25 backdrop-blur-xl font-medium text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:bg-white/22 hover:border-white/40 transition-all cursor-pointer"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span>Watch Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBtnDemoMuted((s) => ({ ...s, opt2: !s.opt2 }))}
                  aria-label={btnDemoMuted.opt2 === false ? "Mute" : "Unmute"}
                  className="w-11 h-11 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:bg-white/20 hover:border-white/40 transition-all flex items-center justify-center cursor-pointer"
                >
                  {btnDemoMuted.opt2 === false ? (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  ) : (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Option 3 */}
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/45">
                  Option 03 — Sharp Editorial
                </div>
                <h3 className="text-lg font-semibold mt-1">Zero-Radius Architectural Frame</h3>
                <p className="text-xs text-white/55 mt-1">Sharp corners, tracked uppercase typography, and matching square icon toggle.</p>
              </div>
              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  className="flex items-center gap-3 px-7 py-3 rounded-none bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.22em] hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span>Watch Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBtnDemoMuted((s) => ({ ...s, opt3: !s.opt3 }))}
                  aria-label={btnDemoMuted.opt3 === false ? "Mute" : "Unmute"}
                  className="w-[42px] h-[42px] rounded-none border border-white/30 bg-black/50 text-white hover:border-white hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer"
                >
                  {btnDemoMuted.opt3 === false ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Option 4 */}
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/45">
                  Option 04 — Brushed Metallic
                </div>
                <h3 className="text-lg font-semibold mt-1">Anodized Chrome Bezel</h3>
                <p className="text-xs text-white/55 mt-1">Matches the metallic divider aesthetic with a subtle brushed-steel sheen.</p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  className="flex items-center gap-2.5 px-7 py-3 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.06)_100%)] text-white border border-white/25 border-t-white/45 backdrop-blur-md font-medium text-sm shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:border-white/50 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.3)_0%,rgba(255,255,255,0.1)_100%)] transition-all cursor-pointer"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span>Watch Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBtnDemoMuted((s) => ({ ...s, opt4: !s.opt4 }))}
                  aria-label={btnDemoMuted.opt4 === false ? "Mute" : "Unmute"}
                  className="w-11 h-11 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.04)_100%)] text-white border border-white/20 border-t-white/40 backdrop-blur-md hover:border-white/45 transition-all flex items-center justify-center cursor-pointer"
                >
                  {btnDemoMuted.opt4 === false ? (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  ) : (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Option 5 */}
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/45">
                  Option 05 — Cinema Red Accent
                </div>
                <h3 className="text-lg font-semibold mt-1">Obsidian + YA. Red Play Cue</h3>
                <p className="text-xs text-white/55 mt-1">Ties into the red YA. eyebrow label with a crisp red play icon.</p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  className="flex items-center gap-3 px-7 py-3 rounded-full bg-black/75 text-white border border-white/20 hover:border-red-500/70 hover:bg-black transition-all font-semibold text-sm cursor-pointer"
                >
                  <span className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  <span>Watch Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBtnDemoMuted((s) => ({ ...s, opt5: !s.opt5 }))}
                  aria-label={btnDemoMuted.opt5 === false ? "Mute" : "Unmute"}
                  className="w-11 h-11 rounded-full bg-black/70 text-white/85 border border-white/20 hover:border-white/45 hover:text-white transition-all flex items-center justify-center cursor-pointer"
                >
                  {btnDemoMuted.opt5 === false ? (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  ) : (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Option 6 */}
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/45">
                  Option 06 — Minimalist Text Link
                </div>
                <h3 className="text-lg font-semibold mt-1">Ghost Underline + Slim Audio Ring</h3>
                <p className="text-xs text-white/55 mt-1">Ultra-lightweight footprint that keeps maximum focus on the film frame.</p>
              </div>
              <div className="flex items-center gap-5 pt-2">
                <button
                  type="button"
                  className="group flex items-center gap-3 py-2 text-white font-mono text-xs uppercase tracking-[0.28em] border-b border-white/35 hover:border-white transition-colors cursor-pointer"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="transition-transform group-hover:translate-x-0.5">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span>Watch Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBtnDemoMuted((s) => ({ ...s, opt6: !s.opt6 }))}
                  aria-label={btnDemoMuted.opt6 === false ? "Mute" : "Unmute"}
                  className="w-9 h-9 rounded-full border border-white/25 text-white/80 hover:text-white hover:border-white/60 transition-colors flex items-center justify-center cursor-pointer"
                >
                  {btnDemoMuted.opt6 === false ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Concept 02 Detail Drawer Modal */}
      <AnimatePresence>
        {selectedCreditDrawer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCreditDrawer(null)}
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl overflow-hidden bg-[#121318] border border-white/15 shadow-2xl grid grid-cols-1 md:grid-cols-12"
            >
              <div className="md:col-span-5 relative min-h-[260px]">
                <img
                  src={selectedCreditDrawer.image}
                  alt={selectedCreditDrawer.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 p-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-white/50 mb-2">
                    <span>{selectedCreditDrawer.year} • {selectedCreditDrawer.type}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedCreditDrawer(null)}
                      className="text-white/60 hover:text-white cursor-pointer"
                    >
                      Close ✕
                    </button>
                  </div>
                  <h3
                    className="text-3xl font-bold text-white uppercase leading-tight"
                    style={{ fontFamily: cinzel.style.fontFamily }}
                  >
                    {selectedCreditDrawer.title}
                  </h3>
                  <div className="text-xs font-bold tracking-[0.15em] text-red-400 uppercase mt-1.5">
                    {selectedCreditDrawer.roles.join(" & ")}
                  </div>
                  <p className="text-sm text-white/75 leading-relaxed mt-4">
                    {selectedCreditDrawer.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/45 mb-2.5">
                    Affiliate &amp; Project Links
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {selectedCreditDrawer.affiliates.map((aff) => (
                      <a
                        key={aff.label}
                        href={aff.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-colors"
                      >
                        <span>{aff.label}</span>
                        <span>↗</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
                          style={{ fontFamily: "var(--font-oswald), sans-serif" }}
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
    </div>
  )
}
