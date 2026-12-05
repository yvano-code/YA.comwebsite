"use client"

import { useState, useEffect } from "react"
import { DesktopVideoHero } from "@/components/desktop-video-hero"
import { ProfileView } from "@/components/profile-view"
import { MobileReelsFeed } from "@/components/mobile-reels-feed"

export default function HomePage() {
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
      <div className={`w-full min-h-screen ${isMobile === null ? "hidden md:block" : isMobile ? "hidden" : "block"}`}>
        {(isMobile === null || !isMobile) && (
          <>
            <DesktopVideoHero />
            <div className="w-full [zoom:0.75]">
              <ProfileView />
            </div>
          </>
        )}
      </div>

      {/* === MOBILE VIEW (Unchanged) === */}
      <main className={`w-full h-[100dvh] overflow-hidden bg-black text-white relative flex flex-col ${isMobile === null ? "block md:hidden" : isMobile ? "block" : "hidden"}`}>
        {(isMobile === null || isMobile) && <MobileReelsFeed />}
      </main>
    </>
  )
}
