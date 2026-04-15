import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
})

export const metadata: Metadata = {
  title: 'VentureGeo - Territory Run',
  description: 'Plataforma de geotecnologia esportiva com gamificação',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`bg-background ${montserrat.variable}`}>
      <body className="bg-background text-foreground overflow-x-hidden font-sans">
        {children}
      </body>
    </html>
  )
}
