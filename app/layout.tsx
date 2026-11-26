import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { BackToTop } from '@/components/back-to-top'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SmoothScroll } from '@/components/smooth-scroll'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Lusungu Mhango | Full-Stack Developer & Aspiring DevOps Engineer',
    template: '%s | Lusungu Mhango',
  },
  description:
    'Portfolio of Lusungu Mhango, a full-stack developer and aspiring DevOps engineer with experience in ICT support, field research and web application projects.',
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    siteName: 'Lusungu Mhango',
    title: 'Lusungu Mhango | Full-Stack Developer & Aspiring DevOps Engineer',
    description: 'Building robust, scalable solutions that drive business growth.',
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
  themeColor: '#0f6b47',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        <SiteHeader />
        {children}
        <SiteFooter />
        <BackToTop />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
