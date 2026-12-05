"use client"

import Link from "next/link"
import Image from "next/image"
import { siteConfig } from "@/lib/site-config"
import { AnimatedLogo } from "@/components/animated-logo"
import { useState, useEffect, useRef } from "react"
import { AwardsSection, DesktopAwardsSection } from "@/components/awards-section"
import { ContactSection } from './contact-section'
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "@/components/theme-provider"

const collaboratorLogos = [
  { src: "CBC_CBC_Gem_logo_resize_nobg.png", alreadyWhite: false },
  { src: "CEE_toronto_nobg.png", alreadyWhite: false },
  { src: "InsightProductions_BAS_Logo-scaled.png", alreadyWhite: true },
  { src: "NSI_Logo_nobg.png", alreadyWhite: false },
  { src: "OYA-Scale-Up-Initiative-Color-White-768x568.png", alreadyWhite: true },
  { src: "ObacLogoShadow-2.png", alreadyWhite: false },
  { src: "POV_White_nobg.png", alreadyWhite: true },
  { src: "FFC_COLOR_TEXT-BLACK_EN.png", alreadyWhite: false },
  { src: "images_nobg.png", alreadyWhite: false },
  { src: "oya_image-asset.webp", alreadyWhite: false },
]

function RecentCollaboratorsBlock() {
  return (
    <div className="flex flex-col w-full desktop-font-body" style={{ fontFamily: 'var(--font-hanken-grotesk), sans-serif' }}>
      {/* Recent Collaborators Grid */}
      <div className="w-full mb-16 lg:mb-24 flex flex-col items-start">
        <h3 className="text-[13px] lg:text-sm uppercase tracking-[0.25em] font-bold text-black/50 dark:text-white/50 mb-10">
          Recent Collaborators
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-12 lg:gap-y-16 gap-x-8 lg:gap-x-12 w-full justify-items-center items-center">
          {collaboratorLogos.map((logo, idx) => (
            <div key={idx} className="relative h-[80px] lg:h-[110px] w-full max-w-[220px] lg:max-w-[280px] flex items-center justify-center transition-transform hover:scale-105">
              <Image
                src={`/projects/collaborators/${logo.src}`}
                alt="Collaborator logo"
                fill
                className={`object-contain transition-all ${logo.alreadyWhite ? "" : "dark:invert dark:hue-rotate-180"}`}
                priority={idx < 5}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const pressArticles = [
  // 2023 - Selected
  { type: "REPORT", publisher: "The Black Academy", desc: "Highlighted in The Black Academy's 2023 Skills Development Program official report.", link: "https://blackacademy.ca/wp-content/themes/wp_tba/docs/TBA-SDP-Report-2023.pdf", linkText: "Read Report" },
  { type: "ROSTER", publisher: "The Black Academy", desc: "Inducted into the 2023 cohort for The Black Academy's Skills Development Program.", link: "https://blackacademy.ca/skills-development-program/sdp-participants/?tab=2023", linkText: "View Roster" },
  { type: "PROFILE", publisher: "OYA Media Group", desc: "Participant in the OYA Media Group ecosystem, recognized for contributions to Black Canadian storytelling.", link: "https://www.oyamediagroup.com/participants#One", linkText: "View Profile" },
  { type: "PHOTOGRAPHY", publisher: "POV Magazine", desc: "Photography featured in POV Magazine's piece on the OYA Media Group.", link: "https://povmagazine.com/oya-media-group/", linkText: "View Photography" },

  // 2024
  { type: "PHOTOGRAPHY", publisher: "LBBOnline", desc: "Photography featured in the coverage of the 'Reclaim The Hoodie' campaign by CEE Centre for Young Black Professionals and Publicis Groupe Canada.", link: "https://lbbonline.com/news/cee-centre-for-young-black-professionals-and-publicis-groupe-canada-reclaim-the-hoodie", linkText: "View Photography" },
  { type: "PHOTOGRAPHY", publisher: "LBBOnline", desc: "Photography featured in coverage of the Publicis Groupe Canada and POV Film Initiative bringing advertising training to BIPOC talent.", link: "https://lbbonline.com/news/The-Publicis-Groupe-Canada-and-POV-Film-Initiative-Bringing-Advertising-Training-to-BIPOC-Talent", linkText: "View Photography" },
  { type: "PHOTOGRAPHY", publisher: "LBBOnline", desc: "Photography featured in coverage of the POV Film and Publicis Groupe Canada launch of their advertising training programme.", link: "https://lbbonline.com/news/POV-Film-and-Publicis-Groupe-Canada-Launch-Advertising-Training-Programme", linkText: "View Photography" },
  { type: "PHOTOGRAPHY", publisher: "LBBOnline", desc: "Photography featured in the article 'Achieving Meaningful DEI Progress at a Time of Uneven Investment'.", link: "https://lbbonline.com/news/Achieving-Meaningful-DEI-Progress-at-a-Time-of-Uneven-Investment", linkText: "View Photography" },

  // 2023
  { type: "FEATURE", publisher: "Black Canadian Creators", desc: "Featured in an exploration of Black Canadian comedy and creative expression in 'Baked Butter Biscuits'.", link: "https://blackcanadiancreators.ca/baked-butter-biscuits-black-canadian-comedy/", linkText: "Read Feature" },
  { type: "FEATURE", publisher: "Snail Mail Media", desc: "Featured in Snail Mail Media for his work on Moongazer.", link: "https://www.snailmailmedia.com/moongazer", linkText: "Read Feature" },

  // 2022
  { type: "PHOTOGRAPHY", publisher: "POV Magazine", desc: "Photography featured in POV Magazine's coverage of documenting the pandemic.", link: "https://povmagazine.com/documenting-the-pandemic/", linkText: "View Photography" },
  { type: "PHOTOGRAPHY", publisher: "POV Magazine", desc: "Photography featured in POV Magazine covering the Hot Docs Forum winners.", link: "https://povmagazine.com/this-land-of-ours-arrest-the-midwife-top-hot-docs-forum-winners/", linkText: "View Photography" },
  { type: "PHOTOGRAPHY", publisher: "CBC News", desc: "Photography featured in CBC's coverage of the National Film Board's racial equity initiatives.", link: "https://www.cbc.ca/news/entertainment/national-film-board-racial-equity-1.6657534", linkText: "View Photography" },

  // 2021
  { type: "AWARD", publisher: "Being Black In Canada", desc: "Awarded the 2021 Canadian Screen Award for Best Direction in a Documentary Series.", link: "https://beingblackincanada.com/black-toronto-winner-best-direction-documentary-series-2021-canadian-screen-awards/", linkText: "Read Announcement" },
  { type: "NEWS", publisher: "Street Voices", desc: "Highlighting the importance of representation with his Canadian Screen Award nomination for directing.", link: "https://streetvoices.ca/news/representation-matters-six-emerging-black-directors-are-nominated-for-a-canadian-screen-award-234", linkText: "Read News" },
  { type: "NOMINATION", publisher: "Academy of Canadian Cinema", desc: "Featured alongside fellow co-directors as a Canadian Screen Award nominee.", link: "https://www.academy.ca/2021/omolola-ajao/", linkText: "View Nomination" },
  { type: "NOMINATION", publisher: "Halifax Black Film Festival", desc: "Coverage of the Canadian Screen Award nomination for 'Being Black in Toronto'.", link: "https://halifaxblackfilm.com/being-black-in-toronto-nominated-at-canadian-screen-awards/", linkText: "Read Announcement" },
  { type: "FESTIVAL", publisher: "Montreal Black Film Festival", desc: "Official selection and premiere at the Montreal Black Film Festival.", link: "https://montrealblackfilm.com/en/event/etre-noir-e-au-canada-2/", linkText: "View Festival" },

  // 2019
  { type: "ALUMNI", publisher: "Being Black In Canada", desc: "Featured as a distinguished 2019 alumni of the Being Black In Canada program.", link: "https://beingblackincanada.com/2019-alumni/", linkText: "View Profile" },
  { type: "PHOTOGRAPHY", publisher: "CBC News", desc: "Photography featured in CBC's 'Absolutely Toronto' 2019 community showcase.", link: "https://www.cbc.ca/news/canada/toronto/community/absolutely-toronto-2019-1.5192331", linkText: "View Photography" },
  { type: "PHOTOGRAPHY", publisher: "CBC Arts", desc: "Photography featured in CBC Arts' coverage of neighborhood champions in Jane and Finch.", link: "https://www.cbc.ca/arts/see-jane-and-finch-through-the-eyes-of-a-neighbourhood-champion-1.5028603", linkText: "View Photography" },
  { type: "PHOTOGRAPHY", publisher: "OYA Media Group", desc: "Original photography featured in the production of 'Mr. Jane and Finch'.", link: "https://www.oyamediagroup.com/original-content/mr-jane-and-finch", linkText: "View Photography" },
]

const PressArticleItem = ({ article, idx }: { article: any, idx: number }) => {
  let borderClass = "border-l-0 border-black/10 dark:border-white/15";
  let padClass = "pl-0 lg:pr-8";

  if (idx % 4 === 0) {
    borderClass = "border-l-0";
    padClass = "pl-0 lg:pr-8";
  } else if (idx % 2 === 0) {
    borderClass = "border-l-0 lg:border-l border-black/10 dark:border-white/15";
    padClass = "pl-0 lg:px-8";
  } else {
    borderClass = "border-l-0 md:border-l border-black/10 dark:border-white/15";
    padClass = "pl-0 md:pl-4 lg:px-8";
  }

  return (
    <div className={`relative flex flex-col justify-between h-full ${borderClass} ${padClass}`}>
      <div>
        <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-black/50 dark:text-white/50 mb-3 flex items-center gap-2">
          <div className="w-1 h-1 rounded-full bg-black/20 dark:bg-white/30"></div>
          {article.type}
        </div>
        <a href={article.link} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
          <h4 className="text-2xl font-semibold tracking-wide uppercase leading-[1.1] mb-2 text-black dark:text-white desktop-font-display" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
            {article.publisher}
          </h4>
        </a>
        <p className="text-[12px] leading-relaxed text-black/70 dark:text-white/70 font-medium max-w-sm mb-6">
          {article.desc}
        </p>
      </div>
      <a href={article.link} target="_blank" rel="noopener noreferrer" className="text-[9px] font-bold tracking-[0.15em] uppercase text-black dark:text-white hover:opacity-60 flex items-center gap-2 w-fit border-b border-black/20 dark:border-white/25 pb-1 mt-auto">
        {article.linkText} <span className="font-sans">↗&#xFE0E;</span>
      </a>
    </div>
  )
}

const DEFAULT_ABOUT_LAYOUT = {
  textX: 0,
  textY: 0,
  textW: 576,
  textH: 0,
  imgX: 0,
  imgY: 0,
  imgW: 440,
  imgH: 580,
  imgSrc: "/projects/PRO_9325-Edit 2.jpg",
  imgFit: "cover" as "cover" | "contain",
  imgRadius: 16,
  imgBorder: "subtle" as "none" | "subtle" | "bold" | "frame",
  titleSize: 48,
  bodySize: 16,
  eyebrow: "Toronto, Canada · Filmmaker & Creative Director",
  heading: "Yvano Antonio",
  p1: "Yvano Antonio is a Toronto-based, Canadian Screen Award-winning director, writer, and photojournalist whose work bridges cinematic storytelling, commercial direction, and documentary realism.",
  p2: "Drawing from lived cultural perspectives and sharp visual composition, he crafts narrative series, music television, and brand films that resonate across screen and print.",
  meta1Label: "Focus",
  meta1Value: "Film, TV & Stills",
  meta2Label: "Based In",
  meta2Value: "Toronto, ON",
  meta3Label: "Recognition",
  meta3Value: "CSA Winner (2021)",
}

export function ProfileView() {
  const [showAllPress, setShowAllPress] = useState(false)
  const [activeSection, setActiveSection] = useState<'about' | 'press' | 'portraits'>('about')
  const [activeBioSection, setActiveBioSection] = useState<'statement' | 'about'>('statement')
  const [currentMobileIndex, setCurrentMobileIndex] = useState(0)
  const [isEditingAbout, setIsEditingAbout] = useState(false)
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false)
  const [toolbarPos, setToolbarPos] = useState({ x: 0, y: 0 })
  const [snapGuides, setSnapGuides] = useState<{
    hCenter: boolean
    hTop: boolean
    hBottom: boolean
    vLeft: boolean
  }>({ hCenter: false, hTop: false, hBottom: false, vLeft: false })
  const [aboutLayout, setAboutLayout] = useState(DEFAULT_ABOUT_LAYOUT)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const textBlockRef = useRef<HTMLDivElement>(null)
  const imgBlockRef = useRef<HTMLDivElement>(null)
  const dragState = useRef<{
    type: "text" | "textWidth" | "img" | "resize" | "toolbar"
    startX: number
    startY: number
    origX: number
    origY: number
    origW: number
    origH: number
  } | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ya-about-layout-v1")
      if (saved) {
        setAboutLayout({ ...DEFAULT_ABOUT_LAYOUT, ...JSON.parse(saved) })
      }
    } catch {}
  }, [])

  const updateAboutLayout = (patch: Partial<typeof DEFAULT_ABOUT_LAYOUT>) => {
    setAboutLayout((prev) => {
      const next = { ...prev, ...patch }
      try {
        localStorage.setItem("ya-about-layout-v1", JSON.stringify(next))
      } catch {}
      return next
    })
  }

  useEffect(() => {
    if (!isEditingAbout) return
    const onMove = (e: PointerEvent) => {
      const d = dragState.current
      if (!d) return
      const dx = e.clientX - d.startX
      const dy = e.clientY - d.startY
      if (d.type === "text") {
        let nextX = Math.round(d.origX + dx)
        let nextY = Math.round(d.origY + dy)
        const textH = textBlockRef.current?.offsetHeight || 420
        const imgH = aboutLayout.imgH
        const halfDiff = Math.round((imgH - textH) / 2)

        let vLeft = false
        let hCenter = false
        let hTop = false
        let hBottom = false

        if (Math.abs(nextX) <= 12) {
          nextX = 0
          vLeft = true
        }
        if (Math.abs(nextY - aboutLayout.imgY) <= 12) {
          nextY = aboutLayout.imgY
          hCenter = true
        } else if (Math.abs(nextY - (aboutLayout.imgY - halfDiff)) <= 12) {
          nextY = aboutLayout.imgY - halfDiff
          hTop = true
        } else if (Math.abs(nextY - (aboutLayout.imgY + halfDiff)) <= 12) {
          nextY = aboutLayout.imgY + halfDiff
          hBottom = true
        }

        setSnapGuides({ hCenter, hTop, hBottom, vLeft })
        updateAboutLayout({ textX: nextX, textY: nextY })
      } else if (d.type === "textWidth") {
        updateAboutLayout({
          textW: Math.max(300, Math.min(1200, Math.round(d.origW + dx))),
          textH: d.origH > 0 ? Math.max(240, Math.min(1000, Math.round(d.origH + dy))) : 0,
        })
      } else if (d.type === "img") {
        const nextX = Math.round(d.origX + dx)
        let nextY = Math.round(d.origY + dy)
        const textH = textBlockRef.current?.offsetHeight || 420
        const imgH = aboutLayout.imgH
        const halfDiff = Math.round((imgH - textH) / 2)

        let hCenter = false
        let hTop = false
        let hBottom = false

        if (Math.abs(nextY - aboutLayout.textY) <= 12) {
          nextY = aboutLayout.textY
          hCenter = true
        } else if (Math.abs(nextY - (aboutLayout.textY + halfDiff)) <= 12) {
          nextY = aboutLayout.textY + halfDiff
          hTop = true
        } else if (Math.abs(nextY - (aboutLayout.textY - halfDiff)) <= 12) {
          nextY = aboutLayout.textY - halfDiff
          hBottom = true
        }

        setSnapGuides({ hCenter, hTop, hBottom, vLeft: false })
        updateAboutLayout({ imgX: nextX, imgY: nextY })
      } else if (d.type === "resize") {
        updateAboutLayout({
          imgW: Math.max(180, Math.min(1000, Math.round(d.origW + dx))),
          imgH: Math.max(200, Math.min(1000, Math.round(d.origH + dy))),
        })
      } else if (d.type === "toolbar") {
        setToolbarPos({
          x: Math.round(d.origX + dx),
          y: Math.round(d.origY + dy),
        })
      }
    }
    const onUp = () => {
      dragState.current = null
      setSnapGuides({ hCenter: false, hTop: false, hBottom: false, vLeft: false })
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
    }
  }, [isEditingAbout])

  useEffect(() => {
    // Set default sections on mobile screens
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      // setActiveBioSection('about')
      setActiveSection('portraits')
    }
  }, [])

  const mobilePortraits = [
    "/projects/IMG_0270.jpeg",
    "/projects/PRO_9325-Edit 2.jpg",
    "/projects/PRO_8342.jpg",
    "/projects/10157E32-F553-4DD4-B336-1D1414F25305.JPG"
  ]

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollLeft = e.currentTarget.scrollLeft
    const width = e.currentTarget.clientWidth
    const index = Math.round(scrollLeft / width)
    if (index !== currentMobileIndex) {
      setCurrentMobileIndex(index)
    }
  }

  const { contact } = siteConfig
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="w-full relative z-10 flex flex-col min-h-[100dvh] bg-transparent text-black dark:text-white desktop-font-body transition-colors duration-500 pt-32 md:pt-12 pb-32">

      {/* Container for constrained width */}
      <div className="w-full mx-auto px-6 lg:px-12">
        {/* Mobile: Recent Collaborators stays at top */}
        <div className="lg:hidden">
          <RecentCollaboratorsBlock />
        </div>
      </div>

      {/* About, Press & Portraits Section - First section under the video player */}
      <div className="w-full px-6 lg:px-12 mt-2 lg:mt-4 mb-24 lg:mb-32">
        {/* Sleek Divider + Editorial Text-Break Theme Switch */}
        <div className="mx-auto w-full max-w-6xl flex items-center mb-14 lg:mb-16">
          <div
            aria-hidden="true"
            className="flex-1 h-px scale-y-[0.75] bg-[linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.08)_22%,rgba(0,0,0,0.28)_72%,rgba(0,0,0,0.45)_92%,transparent_100%)] dark:bg-[linear-gradient(90deg,transparent_0%,rgba(161,161,170,0.16)_22%,rgba(255,255,255,0.42)_72%,rgba(255,255,255,0.68)_92%,transparent_100%)] transition-colors duration-500"
          />
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === "light"}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            style={{ fontFamily: 'var(--font-cinzel), serif' }}
            className="mx-3 shrink-0 inline-flex items-center gap-3 px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.26em] text-black/75 dark:text-white/75 hover:text-black dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.05] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-white"
          >
            <span className={theme === "light" ? "font-bold opacity-100" : "opacity-35"}>
              LIGHT
            </span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white transition-colors"
            />
            <span className={theme === "dark" ? "font-bold opacity-100" : "opacity-35"}>
              DARK
            </span>
          </button>
          <div
            aria-hidden="true"
            className="flex-1 h-px scale-y-[0.75] bg-[linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.45)_8%,rgba(0,0,0,0.28)_28%,rgba(0,0,0,0.08)_78%,transparent_100%)] dark:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.68)_8%,rgba(255,255,255,0.42)_28%,rgba(161,161,170,0.16)_78%,transparent_100%)] transition-colors duration-500"
          />
        </div>
        <div className="mb-16 lg:mb-24 flex items-center">
          {/* Mobile Layout (Portraits First) */}
          <h3 className="md:hidden text-3xl font-semibold tracking-wide uppercase leading-[1.1]" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
            <span 
              onClick={() => setActiveSection('portraits')} 
              className={`cursor-pointer transition-all duration-300 ${activeSection === 'portraits' ? 'text-black dark:text-white underline decoration-[3px] underline-offset-[12px]' : 'text-black/30 dark:text-white/30 hover:text-black/60 dark:hover:text-white/60'}`}
            >
              PORTRAITS
            </span>
            <span className="text-black/30 dark:text-white/30 mx-2">&</span>
            <span 
              onClick={() => setActiveSection('press')} 
              className={`cursor-pointer transition-all duration-300 ${activeSection === 'press' ? 'text-black dark:text-white underline decoration-[3px] underline-offset-[12px]' : 'text-black/30 dark:text-white/30 hover:text-black/60 dark:hover:text-white/60'}`}
            >
              PRESS
            </span>
          </h3>

          {/* Desktop Layout (About, Press & Portraits) */}
          <h3 className="hidden md:flex items-center flex-wrap gap-y-4 text-4xl lg:text-[56px] font-semibold tracking-wide uppercase leading-[1.1]" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
            <span 
              onClick={() => setActiveSection('about')} 
              className={`cursor-pointer transition-all duration-300 ${activeSection === 'about' ? 'text-black dark:text-white underline decoration-[4px] underline-offset-[16px]' : 'text-black/30 dark:text-white/30 hover:text-black/60 dark:hover:text-white/60'}`}
            >
              ABOUT
            </span>
            <span className="text-black/25 dark:text-white/25 mx-4">·</span>
            <span 
              onClick={() => setActiveSection('press')} 
              className={`cursor-pointer transition-all duration-300 ${activeSection === 'press' ? 'text-black dark:text-white underline decoration-[4px] underline-offset-[16px]' : 'text-black/30 dark:text-white/30 hover:text-black/60 dark:hover:text-white/60'}`}
            >
              PRESS
            </span>
            <span className="text-black/25 dark:text-white/25 mx-4">&amp;</span>
            <span 
              onClick={() => setActiveSection('portraits')} 
              className={`cursor-pointer transition-all duration-300 ${activeSection === 'portraits' ? 'text-black dark:text-white underline decoration-[4px] underline-offset-[16px]' : 'text-black/30 dark:text-white/30 hover:text-black/60 dark:hover:text-white/60'}`}
            >
              PORTRAITS
            </span>
          </h3>
        </div>

        <AnimatePresence mode="wait">
          {activeSection === 'about' ? (
            <motion.div
              key="about-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="relative w-full pb-8"
            >
              {/* Customize Toggle & Draggable Floating Toolbar (z-50 so it never hides behind image) */}
              <div
                style={{
                  transform: isEditingAbout ? `translate(${toolbarPos.x}px, ${toolbarPos.y}px)` : undefined,
                }}
                className="relative z-50 hidden md:flex flex-wrap items-center justify-end gap-3 mb-4"
              >
                {isEditingAbout && (
                  <div className="flex flex-wrap items-center gap-4 px-4 py-2 rounded-2xl bg-white/90 dark:bg-zinc-900/95 border border-black/15 dark:border-white/25 backdrop-blur-xl shadow-2xl text-[11px] font-mono">
                    <span
                      onPointerDown={(e) => {
                        dragState.current = {
                          type: "toolbar",
                          startX: e.clientX,
                          startY: e.clientY,
                          origX: toolbarPos.x,
                          origY: toolbarPos.y,
                          origW: 0,
                          origH: 0,
                        }
                      }}
                      title="Drag toolbar"
                      className="px-2 py-0.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-[10px] font-bold cursor-grab active:cursor-grabbing select-none"
                    >
                      ⋮⋮ Move
                    </span>
                    <label className="flex items-center gap-2">
                      <span className="text-black/60 dark:text-white/60 uppercase">Title</span>
                      <input
                        type="range"
                        min={28}
                        max={84}
                        value={aboutLayout.titleSize}
                        onChange={(e) => updateAboutLayout({ titleSize: Number(e.target.value) })}
                        className="w-16 accent-black dark:accent-white cursor-pointer"
                      />
                    </label>
                    <label className="flex items-center gap-2">
                      <span className="text-black/60 dark:text-white/60 uppercase">Body</span>
                      <input
                        type="range"
                        min={12}
                        max={24}
                        value={aboutLayout.bodySize}
                        onChange={(e) => updateAboutLayout({ bodySize: Number(e.target.value) })}
                        className="w-16 accent-black dark:accent-white cursor-pointer"
                      />
                    </label>
                    <label className="flex items-center gap-2">
                      <span className="text-black/60 dark:text-white/60 uppercase">Corners</span>
                      <input
                        type="range"
                        min={0}
                        max={64}
                        value={aboutLayout.imgRadius}
                        onChange={(e) => updateAboutLayout({ imgRadius: Number(e.target.value) })}
                        className="w-16 accent-black dark:accent-white cursor-pointer"
                      />
                    </label>
                    <div className="flex items-center gap-1">
                      <span className="text-black/60 dark:text-white/60 uppercase mr-1">Border</span>
                      {(["none", "subtle", "bold", "frame"] as const).map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => updateAboutLayout({ imgBorder: b })}
                          className={`px-2 py-0.5 rounded uppercase text-[10px] cursor-pointer ${
                            aboutLayout.imgBorder === b
                              ? "bg-black text-white dark:bg-white dark:text-black font-bold"
                              : "text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateAboutLayout({
                          imgFit: aboutLayout.imgFit === "cover" ? "contain" : "cover",
                        })
                      }
                      className="px-2 py-0.5 rounded border border-black/15 dark:border-white/20 text-black/75 dark:text-white/80 uppercase text-[10px] cursor-pointer"
                    >
                      Fit: {aboutLayout.imgFit}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAboutLayout(DEFAULT_ABOUT_LAYOUT)
                        try {
                          localStorage.removeItem("ya-about-layout-v1")
                        } catch {}
                      }}
                      className="text-red-500 hover:opacity-75 uppercase cursor-pointer font-bold"
                    >
                      Reset
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setIsEditingAbout((v) => !v)}
                  className={`px-4 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                    isEditingAbout
                      ? "bg-black text-white dark:bg-white dark:text-black border-transparent font-bold"
                      : "bg-black/5 dark:bg-white/10 text-black/70 dark:text-white/80 border-black/15 dark:border-white/20 hover:bg-black/10 dark:hover:bg-white/20"
                  }`}
                >
                  {isEditingAbout ? "Done Editing" : "Customize Layout"}
                </button>
              </div>

              <div className="relative w-full flex flex-col md:flex-row items-center justify-start gap-12 lg:gap-20">
                {/* Live Snapping Guidelines */}
                {isEditingAbout && (
                  <div className="pointer-events-none absolute inset-0 z-30">
                    {/* Subtle center-of-page vertical reference */}
                    <div className="absolute inset-y-0 left-1/2 w-px border-l border-dashed border-black/15 dark:border-white/15" />

                    {snapGuides.vLeft && (
                      <div className="absolute inset-y-0 left-0 w-[1.5px] bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                    )}
                    {snapGuides.hCenter && (
                      <div
                        style={{ transform: `translateY(${aboutLayout.imgY}px)` }}
                        className="absolute inset-x-0 top-1/2 h-[1.5px] bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                      />
                    )}
                    {snapGuides.hTop && (
                      <div
                        style={{ transform: `translateY(${aboutLayout.imgY}px)` }}
                        className="absolute inset-x-0 top-0 h-[1.5px] bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.8)]"
                      />
                    )}
                    {snapGuides.hBottom && (
                      <div
                        style={{ transform: `translateY(${aboutLayout.imgY}px)` }}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.8)]"
                      />
                    )}
                  </div>
                )}

                {/* Left: Clean Bio (Draggable + Corner-Resizable + Full Text Editable) */}
                <div
                  ref={textBlockRef}
                  style={{
                    transform: `translate(${aboutLayout.textX}px, ${aboutLayout.textY}px)`,
                    width: `min(100%, ${aboutLayout.textW}px)`,
                    minHeight: aboutLayout.textH > 0 ? `${aboutLayout.textH}px` : undefined,
                  }}
                  className={`relative shrink-0 flex flex-col justify-center space-y-6 ${
                    isEditingAbout
                      ? "p-5 pr-8 pb-10 rounded-2xl border-2 border-dashed border-black/30 dark:border-white/35 bg-black/[0.02] dark:bg-white/[0.03]"
                      : ""
                  }`}
                >
                  {isEditingAbout && (
                    <>
                      <div
                        onPointerDown={(e) => {
                          dragState.current = {
                            type: "text",
                            startX: e.clientX,
                            startY: e.clientY,
                            origX: aboutLayout.textX,
                            origY: aboutLayout.textY,
                            origW: aboutLayout.textW,
                            origH: aboutLayout.textH,
                          }
                        }}
                        className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-black text-white dark:bg-white dark:text-black text-[10px] font-mono uppercase tracking-wider cursor-grab active:cursor-grabbing select-none"
                      >
                        <span>⋮⋮ Drag Text Block</span>
                      </div>
                      {/* Bottom-Right Corner Resize Handle (matches image handle) */}
                      <div
                        onPointerDown={(e) => {
                          e.stopPropagation()
                          const parentEl = e.currentTarget.parentElement
                          const currentH = aboutLayout.textH > 0 ? aboutLayout.textH : (parentEl?.offsetHeight || 420)
                          dragState.current = {
                            type: "textWidth",
                            startX: e.clientX,
                            startY: e.clientY,
                            origX: aboutLayout.textX,
                            origY: aboutLayout.textY,
                            origW: aboutLayout.textW,
                            origH: currentH,
                          }
                        }}
                        title="Drag corner to resize text bubble"
                        className="absolute bottom-3 right-3 z-20 w-8 h-8 rounded-full bg-white text-black shadow-lg border border-black/20 flex items-center justify-center cursor-nwse-resize text-xs font-bold select-none"
                      >
                        ⤡
                      </div>
                    </>
                  )}

                  {isEditingAbout ? (
                    <input
                      type="text"
                      value={aboutLayout.eyebrow}
                      onChange={(e) => updateAboutLayout({ eyebrow: e.target.value })}
                      className="w-full bg-transparent border-b border-black/20 dark:border-white/20 pb-1 text-[11px] font-mono uppercase tracking-[0.28em] text-black/60 dark:text-white/65 outline-none"
                    />
                  ) : (
                    <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-black/50 dark:text-white/55">
                      {aboutLayout.eyebrow}
                    </div>
                  )}

                  {isEditingAbout ? (
                    <input
                      type="text"
                      value={aboutLayout.heading}
                      onChange={(e) => updateAboutLayout({ heading: e.target.value })}
                      className="w-full bg-transparent border-b border-black/20 dark:border-white/20 pb-1 font-semibold uppercase tracking-wide leading-[1.08] text-black dark:text-white outline-none"
                      style={{
                        fontFamily: "var(--font-cinzel), serif",
                        fontSize: `${aboutLayout.titleSize}px`,
                      }}
                    />
                  ) : (
                    <h4
                      className="font-semibold uppercase tracking-wide leading-[1.08] text-black dark:text-white"
                      style={{
                        fontFamily: "var(--font-cinzel), serif",
                        fontSize: `${aboutLayout.titleSize}px`,
                      }}
                    >
                      {aboutLayout.heading}
                    </h4>
                  )}

                  <div
                    className="space-y-4 leading-relaxed text-black/75 dark:text-white/75 font-medium"
                    style={{ fontSize: `${aboutLayout.bodySize}px` }}
                  >
                    {isEditingAbout ? (
                      <>
                        <textarea
                          rows={3}
                          value={aboutLayout.p1}
                          onChange={(e) => updateAboutLayout({ p1: e.target.value })}
                          className="w-full bg-transparent border border-black/15 dark:border-white/20 rounded-lg p-2 outline-none resize-y"
                        />
                        <textarea
                          rows={3}
                          value={aboutLayout.p2}
                          onChange={(e) => updateAboutLayout({ p2: e.target.value })}
                          className="w-full bg-transparent border border-black/15 dark:border-white/20 rounded-lg p-2 outline-none resize-y"
                        />
                      </>
                    ) : (
                      <>
                        <p>{aboutLayout.p1}</p>
                        <p>{aboutLayout.p2}</p>
                      </>
                    )}
                  </div>

                  <div className="pt-6 border-t border-black/10 dark:border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-6">
                    {[
                      { lk: "meta1Label" as const, vk: "meta1Value" as const },
                      { lk: "meta2Label" as const, vk: "meta2Value" as const },
                      { lk: "meta3Label" as const, vk: "meta3Value" as const },
                    ].map(({ lk, vk }) => (
                      <div key={lk}>
                        {isEditingAbout ? (
                          <>
                            <input
                              type="text"
                              value={aboutLayout[lk]}
                              onChange={(e) => updateAboutLayout({ [lk]: e.target.value })}
                              className="w-full bg-transparent border-b border-black/15 dark:border-white/20 text-[10px] font-mono uppercase tracking-[0.2em] text-black/55 dark:text-white/55 mb-1 outline-none"
                            />
                            <input
                              type="text"
                              value={aboutLayout[vk]}
                              onChange={(e) => updateAboutLayout({ [vk]: e.target.value })}
                              className="w-full bg-transparent border-b border-black/15 dark:border-white/20 text-xs font-semibold uppercase tracking-wider text-black dark:text-white outline-none"
                            />
                          </>
                        ) : (
                          <>
                            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-black/45 dark:text-white/45 mb-1">
                              {aboutLayout[lk]}
                            </div>
                            <div className="text-xs font-semibold uppercase tracking-wider text-black dark:text-white">
                              {aboutLayout[vk]}
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Editorial Portrait (Draggable + Resizable + Upload + Border/Radius) */}
                <div
                  className="shrink-0 relative"
                  style={{
                    transform: `translate(${aboutLayout.imgX}px, ${aboutLayout.imgY}px)`,
                  }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0]
                      if (!file) return
                      setIsUploadingPhoto(true)
                      try {
                        const formData = new FormData()
                        formData.append("file", file)
                        const res = await fetch("/api/upload-about-image", {
                          method: "POST",
                          body: formData,
                        })
                        if (res.ok) {
                          const data = await res.json()
                          if (data.url) {
                            updateAboutLayout({ imgSrc: data.url })
                          }
                        }
                      } finally {
                        setIsUploadingPhoto(false)
                      }
                    }}
                  />

                  <div
                    onPointerDown={(e) => {
                      if (!isEditingAbout) return
                      dragState.current = {
                        type: "img",
                        startX: e.clientX,
                        startY: e.clientY,
                        origX: aboutLayout.imgX,
                        origY: aboutLayout.imgY,
                        origW: aboutLayout.imgW,
                        origH: aboutLayout.imgH,
                      }
                    }}
                    style={{
                      width: `${aboutLayout.imgW}px`,
                      height: `${aboutLayout.imgH}px`,
                      borderRadius: `${aboutLayout.imgRadius}px`,
                    }}
                    className={`relative overflow-hidden select-none transition-shadow ${
                      isEditingAbout
                        ? "border-2 border-dashed border-black/50 dark:border-white/60 cursor-grab active:cursor-grabbing shadow-2xl"
                        : aboutLayout.imgBorder === "none"
                          ? "border-0"
                          : aboutLayout.imgBorder === "bold"
                            ? "border-4 border-black dark:border-white shadow-2xl"
                            : aboutLayout.imgBorder === "frame"
                              ? "p-3 bg-white/75 dark:bg-white/10 backdrop-blur-md border border-black/15 dark:border-white/20 shadow-2xl"
                              : "border border-black/10 dark:border-white/15 shadow-2xl"
                    }`}
                  >
                    <div
                      className="relative w-full h-full overflow-hidden"
                      style={{
                        borderRadius:
                          aboutLayout.imgBorder === "frame"
                            ? `${Math.max(0, aboutLayout.imgRadius - 6)}px`
                            : undefined,
                      }}
                    >
                      <img
                        src={aboutLayout.imgSrc}
                        alt="Yvano Antonio"
                        className={`w-full h-full pointer-events-none ${
                          aboutLayout.imgFit === "contain" ? "object-contain" : "object-cover"
                        }`}
                      />
                    </div>

                    {isEditingAbout && (
                      <>
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation()
                            fileInputRef.current?.click()
                          }}
                          className="absolute top-3 left-3 z-20 px-3 py-1.5 rounded-full bg-black/80 text-white dark:bg-white/90 dark:text-black text-[10px] font-mono uppercase tracking-wider shadow-lg hover:opacity-90 cursor-pointer"
                        >
                          {isUploadingPhoto ? "Saving..." : "Upload Photo"}
                        </button>

                        <div
                          onPointerDown={(e) => {
                            e.stopPropagation()
                            dragState.current = {
                              type: "resize",
                              startX: e.clientX,
                              startY: e.clientY,
                              origX: aboutLayout.imgX,
                              origY: aboutLayout.imgY,
                              origW: aboutLayout.imgW,
                              origH: aboutLayout.imgH,
                            }
                          }}
                          title="Drag to resize"
                          className="absolute bottom-3 right-3 z-20 w-8 h-8 rounded-full bg-white text-black shadow-lg border border-black/20 flex items-center justify-center cursor-nwse-resize text-xs font-bold"
                        >
                          ⤡
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : activeSection === 'press' ? (
            <motion.div
              key="press-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12 lg:gap-y-16 gap-x-0">
                {pressArticles.slice(0, 4).map((article, idx) => (
                  <PressArticleItem key={`press-${idx}`} article={article} idx={idx} />
                ))}
              </div>

              <AnimatePresence>
                {showAllPress && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden origin-top"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12 lg:gap-y-16 gap-x-0 pt-12 lg:pt-16">
                      {pressArticles.slice(4).map((article, idx) => {
                        const realIdx = idx + 4;
                        return (
                          <motion.div
                            key={`press-more-${realIdx}`}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.05, ease: "easeOut" }}
                            className="h-full"
                          >
                            <PressArticleItem article={article} idx={realIdx} />
                          </motion.div>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* View All Button */}
              <div className="w-full flex justify-center mt-12 mb-8 transform-gpu translate-z-0">
                <button
                  onClick={() => setShowAllPress(!showAllPress)}
                  className="text-xs font-bold tracking-[0.2em] uppercase text-black/50 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors border-b border-black/20 dark:border-white/25 pb-1 outline-none transform-gpu translate-z-0"
                >
                  {showAllPress ? "Show Less" : "View All Press"}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="portraits-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              {/* Desktop Portraits */}
              <div className="hidden md:flex w-full gap-4 h-[60vh] lg:h-[80vh] justify-center items-center">
                {mobilePortraits.map((src, i) => (
                  <div 
                    key={i} 
                    className="relative h-full flex-1"
                  >
                    <Image 
                      src={src} 
                      alt={`Portrait ${i + 1}`} 
                      fill 
                      className="object-cover" 
                    />
                  </div>
                ))}
              </div>
              
              {/* Mobile Portraits */}
              <div className="md:hidden w-full flex flex-col relative pb-8 group bg-black/5">
                <div 
                  className="w-full flex overflow-x-auto snap-x snap-mandatory hide-scrollbar"
                  onScroll={handleScroll}
                >
                  {mobilePortraits.map((src, i) => (
                    <div key={i} className="min-w-full w-full shrink-0 snap-center relative aspect-[3/4] overflow-hidden flex items-center justify-center">
                      <Image 
                        src={src} 
                        alt={`Portrait ${i + 1}`} 
                        fill 
                        className="object-cover relative z-10" 
                      />
                    </div>
                  ))}
                </div>
                
                {/* UI Indicators */}
                <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-1.5 pointer-events-none z-20">
                  {mobilePortraits.map((_, i) => (
                    <div 
                      key={i} 
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${currentMobileIndex === i ? 'bg-white scale-125' : 'bg-white/50'}`} 
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* FILMOGRAPHY & CREDITS SECTION (with Mobile Awards) */}
      <div className="-mt-8">
        <AwardsSection hideDesktopAwards />
      </div>

      {/* Desktop: Awards & Official Selections */}
      <div className="mt-24 lg:mt-36">
        <DesktopAwardsSection compactBottom />
      </div>

      {/* Desktop: Recent Collaborators */}
      <div className="hidden lg:block w-full mx-auto px-6 lg:px-12 mt-2 lg:mt-4">
        <RecentCollaboratorsBlock />
      </div>

      {/* Let's Stay In Touch - Stacked and Centered */}
      <div className="w-full px-6 flex flex-col items-center text-center -mt-4 lg:mt-28 mb-16 lg:mb-24 relative z-20">
          <span className="text-[13px] lg:text-[14px] uppercase tracking-[0.25em] font-bold text-black/50 dark:text-white/50 mb-9">
            LET'S STAY IN TOUCH
          </span>
          <div className="flex flex-row flex-wrap justify-center items-center gap-7 sm:gap-9">
            {siteConfig.social.instagram && (
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black dark:text-white hover:text-black/40 dark:hover:text-white/50 transition-colors"
              >
                <svg className="w-7 h-7 sm:w-[37px] sm:h-[37px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            )}
            {siteConfig.social.tiktok && (
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black dark:text-white hover:text-black/40 dark:hover:text-white/50 transition-colors"
              >
                <svg className="w-7 h-7 sm:w-[37px] sm:h-[37px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
              </a>
            )}
            {siteConfig.social.twitch && (
              <a
                href={siteConfig.social.twitch}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black dark:text-white hover:text-black/40 dark:hover:text-white/50 transition-colors"
              >
                <svg className="w-7 h-7 sm:w-[37px] sm:h-[37px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2H3v16h5v4l4-4h5l4-4V2zm-10 9V7m5 4V7"></path></svg>
              </a>
            )}
            <a
              href={`mailto:${contact.email}`}
              className="text-black dark:text-white hover:text-black/40 dark:hover:text-white/50 transition-colors"
            >
              <svg className="w-7 h-7 sm:w-[37px] sm:h-[37px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </a>
          </div>
        </div>

    </div>
  )
}
