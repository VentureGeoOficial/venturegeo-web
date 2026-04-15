'use client'

import { Compass } from 'lucide-react'

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center flex-col gap-8">
      {/* Logo Container */}
      <div className="flex items-center justify-center">
        <div className="relative w-32 h-32">
          {/* Compass rose background */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Compass className="w-24 h-24 text-accent-lime opacity-80" strokeWidth={1.5} />
          </div>

          {/* Fox mascot icon (simplified) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-5xl">🦊</div>
          </div>
        </div>
      </div>

      {/* Branding */}
      <div className="text-center space-y-2">
        <h1 className="text-5xl font-bold tracking-tighter">
          <span className="text-white">VENTURE</span>
          <span className="text-accent-lime">GEO</span>
        </h1>
        <p className="text-accent-blue text-lg font-medium">Territory Run</p>
      </div>

      {/* Loading indicator */}
      <div className="space-y-4 text-center">
        <div className="flex gap-2 items-center justify-center">
          <div className="w-2 h-2 bg-accent-lime rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-2 h-2 bg-accent-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-accent-lime rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
        <p className="text-neutral-400 text-sm">Iniciando sua aventura...</p>
      </div>

      {/* Auto-navigate after 3 seconds */}
      <script>{`setTimeout(() => {
        document.querySelector('[data-splash-complete]')?.click()
      }, 3000)`}</script>

      <button
        data-splash-complete
        onClick={onComplete}
        className="hidden"
        aria-hidden="true"
      >
        Continuar
      </button>
    </div>
  )
}
