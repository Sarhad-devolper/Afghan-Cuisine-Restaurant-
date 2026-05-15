import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { LanguageProvider } from '@/lib/language-context'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Afghan Cuisine | Authentic Afghan Restaurant',
  description: 'Experience the rich culinary heritage of Afghanistan. Authentic Afghan dishes, traditional hospitality, and premium dining experience. Order online or reserve your table.',
  keywords: ['Afghan restaurant', 'Afghan cuisine', 'Kabuli Pulao', 'Afghan food', 'Kabab', 'Halal restaurant', 'Afghan dining'],
  authors: [{ name: 'Afghan Cuisine' }],
  icons: {
    icon: '/favicon-v1.ico',
  },
  openGraph: {
    title: 'Afghan Cuisine | Authentic Afghan Restaurant',
    description: 'Experience the rich culinary heritage of Afghanistan with our authentic dishes and warm hospitality.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Afghan Cuisine',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Afghan Cuisine | Authentic Afghan Restaurant',
    description: 'Experience the rich culinary heritage of Afghanistan.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#d4af37',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
