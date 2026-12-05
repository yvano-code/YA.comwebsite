"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DesktopVideoHero } from "@/components/desktop-video-hero"
import { ProfileView } from "@/components/profile-view"

export default function AboutPage() {
  const router = useRouter()
  const [isMobile, setIsMobile] = useState<boolean | null>(null)

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      if (!mobile) {
        router.replace("/")
      }
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [router])

  if (isMobile !== true) {
    return null
  }

  return (
    <div className="w-full min-h-screen md:hidden">
      <DesktopVideoHero />
      <div className="w-full [zoom:0.75]">
        <ProfileView />
      </div>
    </div>
  )
}
