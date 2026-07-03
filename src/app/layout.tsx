import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono, Noto_Sans_JP } from 'next/font/google'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/components/auth/AuthProvider'
import '@/styles/globals.css'

const display = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })
const japanese = Noto_Sans_JP({ subsets: ['latin'], variable: '--font-ja', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  title: {
    default: 'Yoru Japan — Premium Japan Travel Experiences',
    template: '%s | Yoru Japan',
  },
  description:
    'Discover Japan through immersive, cinematic travel experiences. Book curated tours across Tokyo, Kyoto, Osaka, Hokkaido and Okinawa.',
  keywords: ['Japan travel', 'Tokyo tours', 'Kyoto', 'premium travel', 'Japan booking'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: 'Yoru Japan',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050508',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable} ${mono.variable} ${japanese.variable} bg-yoru-black text-yoru-text-primary antialiased`}>
        <AuthProvider>{children}</AuthProvider>
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#111118',
              border: '1px solid #1e1e2e',
              color: '#f0f0f8',
            },
          }}
        />
      </body>
    </html>
  )
}
