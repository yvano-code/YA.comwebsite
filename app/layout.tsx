import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display, Outfit, Hanken_Grotesk, Sedgwick_Ave_Display, Permanent_Marker, Oswald, Cinzel, Manrope } from 'next/font/google'
import './globals.css'
import { siteConfig } from '@/lib/site-config'

const inter = Inter({ subsets: ['latin'] })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })
const hankenGrotesk = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken-grotesk' })
const sedgwickDisplay = Sedgwick_Ave_Display({ weight: "400", subsets: ['latin'], variable: '--font-sedgwick-display' })
const permanentMarker = Permanent_Marker({ weight: "400", subsets: ['latin'], variable: '--font-permanent-marker' })
const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald' })
const cinzel = Cinzel({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-cinzel' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

export const metadata: Metadata = {
  metadataBase: new URL('https://yvanoantonio.com'),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  generator: 'v0.app',
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: 'https://yvanoantonio.com',
    siteName: siteConfig.name,
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: 'white',
  viewportFit: 'cover',
}

import { SiteFooter } from '@/components/site-footer'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import { DesktopBottomNav } from '@/components/desktop-bottom-nav'
import { GlobalBackgroundWrapper } from '@/components/global-background-wrapper'
import { ThemeProvider } from '@/components/theme-provider'

import fs from 'fs'
import path from 'path'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Yvano Wickham-Edwards",
              "alternateName": "Yvano Antonio",
              "url": "https://yvanoantonio.com",
              "jobTitle": "Director & Filmmaker",
              "sameAs": [
                "https://www.instagram.com/yvanoantonio",
                "https://www.tiktok.com/@yvanoantonio",
                "https://www.imdb.com/name/nm10557262/"
              ]
            })
          }}
        />
      </head>
      <body className={`${inter.className} ${playfair.variable} ${outfit.variable} ${hankenGrotesk.variable} ${sedgwickDisplay.variable} ${permanentMarker.variable} ${oswald.variable} ${cinzel.variable} ${manrope.variable} antialiased bg-black text-white selection:bg-white selection:text-black min-h-[100dvh] relative`}>
        <ThemeProvider>
        {/* Patch for Brave Browser Wallet injecting broken scripts and crashing Next.js Dev Server */}
        <script dangerouslySetInnerHTML={{ __html: `if (typeof window !== 'undefined' && !window.ethereum) { window.ethereum = {}; }` }} />
        
        {/* Global Background (Lava lamp & glass overlay, excluded on test routes) */}
        <GlobalBackgroundWrapper />

        <div className="flex min-h-screen flex-col">
          <main className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
        {process.env.NODE_ENV === 'development' && (
          <DesktopBottomNav isGlobal={true} />
        )}
        <MobileBottomNav />
        
        {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
