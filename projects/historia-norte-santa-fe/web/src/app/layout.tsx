import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/Nav'
import { GrainOverlay } from '@/components/GrainOverlay'
import { ThemeScript } from '@/components/ThemeScript'

export const metadata: Metadata = {
  title: 'Historia del Norte de Santa Fe',
  description: 'Archivo documental y divulgación histórica del Seminario Permanente de Historia del Norte de Santa Fe',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Expanded:wght@600;700;800&family=Archivo:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeScript />
        <GrainOverlay />
        <Nav />
        <main className="page-content">{children}</main>
      </body>
    </html>
  )
}
