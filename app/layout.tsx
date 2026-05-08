import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  weight: ['400', '500', '600', '700', '800'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'TrueStamp — Blockchain Document Authentication',
  description:
    'Register, verify, and protect any document on the Polygon blockchain. Instant SHA-256 verification in under 3 seconds — for education, healthcare, legal, and government sectors.',
  keywords: ['blockchain', 'document verification', 'SHA-256', 'Polygon', 'authentication', 'TrueStamp'],
  authors: [{ name: 'TrueStamp' }],
  openGraph: {
    title: 'TrueStamp — Blockchain Document Authentication',
    description: 'Cryptographic trust for a fraud-free India. Powered by Polygon.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#1A3A5C',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
