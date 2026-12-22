import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Anton, Manrope } from 'next/font/google'
import './globals.css'

const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

export const metadata: Metadata = {
  title: 'Aryan Singh — AI Engineer & Developer',
  description:
    'Portfolio of Aryan Singh, Computer Science Engineering student and AI Engineer Intern building intelligent software and AI-powered applications.',
  generator: 'v0.app',
  keywords: ['Aryan Singh', 'AI Engineer', 'Developer', 'Portfolio', 'Machine Learning', 'Full-Stack'],
  authors: [{ name: 'Aryan Singh' }],
  openGraph: {
    title: 'Aryan Singh — AI Engineer & Developer',
    description: 'I build intelligent software and AI-powered applications.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#101010',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${manrope.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
