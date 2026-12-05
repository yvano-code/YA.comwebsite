"use client"

import Link from "next/link"
import Image from "next/image"
import { siteConfig } from "@/lib/site-config"
import { AnimatedLogo } from "@/components/animated-logo"
import { useState, useEffect } from "react"
import { AwardsSection, DesktopAwardsSection } from "@/components/awards-section"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "@/components/theme-provider"
import { AboutSection } from "@/components/about-section"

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
          <h4 className="text-2xl font-semibold tracking-wide uppercase leading-[1.1] mb-2 text-black dark:text-white desktop-font-display" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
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

export function ProfileView() {
  const isDev = process.env.NODE_ENV === "development"
  const [showAllPress, setShowAllPress] = useState(false)
  const [activeSection, setActiveSection] = useState<'about' | 'press' | 'portraits'>('about')
  const [currentMobileIndex, setCurrentMobileIndex] = useState(0)
  const [isEditingAbout, setIsEditingAbout] = useState(false)
  const [isAboutDirty, setIsAboutDirty] = useState(false)
  const [doneSignal, setDoneSignal] = useState(0)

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
          <h3 className="md:hidden text-3xl font-semibold tracking-wide uppercase leading-[1.1]" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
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

          {isDev && activeSection === 'about' && (
            <div className="hidden md:flex items-center gap-3 ml-auto">
              {isAboutDirty && !isEditingAbout && (
                <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-[10px] font-mono uppercase tracking-wider">
                  Unsaved Local Changes
                </span>
              )}
              <button
                type="button"
                aria-pressed={isEditingAbout}
                onClick={() => {
                  if (isEditingAbout) {
                    setDoneSignal((n) => n + 1)
                  } else {
                    setIsEditingAbout(true)
                  }
                }}
                className={`px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  isEditingAbout
                    ? "bg-black text-white dark:bg-white dark:text-black border-transparent font-bold shadow-lg"
                    : "bg-black/5 dark:bg-white/10 text-black/80 dark:text-white/85 border-black/15 dark:border-white/20 hover:bg-black/10 dark:hover:bg-white/20"
                }`}
              >
                {isEditingAbout ? "Done Editing" : "Customize Layout"}
              </button>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {activeSection === 'about' ? (
            <AboutSection
              isDev={isDev}
              isEditingAbout={isEditingAbout}
              onSetEditingAbout={setIsEditingAbout}
              onDirtyChange={setIsAboutDirty}
              doneSignal={doneSignal}
            />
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
