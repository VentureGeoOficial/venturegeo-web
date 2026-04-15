'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Heart } from 'lucide-react'

export function AboutSection() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Sobre VentureGeo</CardTitle>
          <CardDescription>Conheça mais sobre nosso projeto</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Logo section */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="text-6xl">🦊</div>
            <div>
              <h2 className="text-3xl font-bold">
                <span className="text-white">VENTURE</span>
                <span className="text-accent-lime">GEO</span>
              </h2>
              <p className="text-accent-blue font-medium">Territory Run</p>
            </div>
          </div>

          {/* Version and info */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 space-y-3">
            <div>
              <p className="text-sm text-neutral-400">Versão</p>
              <p className="text-lg font-semibold text-accent-lime">v2.0</p>
            </div>
            <div className="border-t border-neutral-800 pt-3">
              <p className="text-sm text-neutral-400">Desenvolvido por</p>
              <p className="text-lg font-semibold text-white">Leonardo Souza Bastos</p>
              <p className="text-sm text-neutral-400">ADS UniPiaget 2026.1</p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-accent-lime mb-2">Missão</h3>
              <p className="text-neutral-300 text-sm leading-relaxed">
                Territory Run é uma plataforma de geotecnologia esportiva que gamifica a experiência de corrida, transformando a conquista de territórios em uma aventura competitiva e engajadora.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-accent-lime mb-2">Características</h3>
              <ul className="text-neutral-300 text-sm space-y-1">
                <li>✨ Gamificação com sistema de territórios</li>
                <li>🗺️ Mapeamento geoespacial em tempo real</li>
                <li>🏆 Ranking competitivo entre usuários</li>
                <li>📱 Notificações personalizáveis</li>
                <li>🛡️ Segurança com autenticação de dois fatores</li>
                <li>🌍 Comunidade global de corredores</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-accent-lime mb-2">Tecnologias</h3>
              <p className="text-neutral-300 text-sm">
                Construído com Next.js, React, TypeScript, Tailwind CSS e integração com APIs de geolocalização.
              </p>
            </div>
          </div>

          {/* Compliance */}
          <div className="bg-accent-blue/10 border border-accent-blue/30 rounded-lg p-4 space-y-2">
            <h3 className="text-sm font-semibold text-accent-blue">Conformidade</h3>
            <p className="text-sm text-neutral-300">
              A plataforma está em conformidade com a LGPD (Lei Geral de Proteção de Dados) e protege a privacidade dos usuários.
            </p>
          </div>

          {/* Made with love */}
          <div className="flex items-center justify-center gap-2 text-sm text-neutral-400 pt-4">
            <span>Feito com</span>
            <Heart className="h-4 w-4 fill-red-500 text-red-500" />
            <span>para a comunidade de corredores</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
