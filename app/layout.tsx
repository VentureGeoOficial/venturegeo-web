import type { Metadata } from 'next'
import './globals.css'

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
    <html lang="pt-BR" className="bg-background">
      <body className="bg-background text-foreground overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
