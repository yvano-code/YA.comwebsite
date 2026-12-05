"use client"

import { useState, useEffect } from "react"
import { TestarossaSlider } from "@/components/testarossa-slider"
import { siteConfig } from "@/lib/site-config"
import { DesktopVideoHero } from "@/components/desktop-video-hero"
import { ProfileView } from "@/components/profile-view"

export default function AboutPage() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  return (
    <>
      {/* === DESKTOP VIEW === */}
      <main className={`w-full h-[100dvh] overflow-hidden bg-black relative flex flex-col ${isMobile === null ? "hidden md:block" : isMobile ? "hidden" : "block"}`}>
        {(isMobile === null || !isMobile) && <TestarossaSlider items={siteConfig.projects} />}
      </main>

      {/* === MOBILE VIEW (Unchanged) === */}
      <div className={`w-full min-h-screen ${isMobile === null ? "block md:hidden" : isMobile ? "block" : "hidden"}`}>
        {(isMobile === null || isMobile) && (
          <>
            <DesktopVideoHero />
            <div className="w-full [zoom:0.75]">
              <ProfileView />
            </div>
          </>
        )}
      </div>
    </>
  )
}
