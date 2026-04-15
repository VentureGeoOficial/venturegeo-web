'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

export function Footer() {
  const [showCookieConsent, setShowCookieConsent] = useState(true)

  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 text-neutral-300">
      {/* Cookie Consent Banner */}
      {showCookieConsent && (
        <div className="bg-accent-blue/10 border-b border-accent-blue/30 p-4">
          <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex-1 text-sm">
              <p className="text-neutral-200 font-medium mb-1">
                🍪 Consentimento de Cookies e Dados
              </p>
              <p className="text-neutral-400">
                Usamos cookies para melhorar sua experiência. Ao continuar usando o Territory Run, você concorda com nossa{' '}
                <a href="#privacy" className="text-accent-lime hover:underline">
                  Política de Privacidade
                </a>
                .
              </p>
            </div>
            <button
              onClick={() => setShowCookieConsent(false)}
              className="shrink-0 px-4 py-2 bg-accent-lime text-primary rounded font-medium hover:bg-yellow-400 transition-colors"
            >
              Aceitar
            </button>
            <button
              onClick={() => setShowCookieConsent(false)}
              className="shrink-0 text-neutral-400 hover:text-neutral-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Footer content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              <span className="text-white">VENTURE</span>
              <span className="text-accent-lime">GEO</span>
            </h3>
            <p className="text-sm text-neutral-400">
              Plataforma de geotecnologia esportiva que gamifica a experiência de corrida.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Informações</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#privacy" className="text-neutral-400 hover:text-accent-lime transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#terms" className="text-neutral-400 hover:text-accent-lime transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#cookies" className="text-neutral-400 hover:text-accent-lime transition-colors">
                  Política de Cookies
                </a>
              </li>
              <li>
                <a href="#accessibility" className="text-neutral-400 hover:text-accent-lime transition-colors">
                  Acessibilidade
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:venturegeooficial@gmail.com" className="text-neutral-400 hover:text-accent-lime transition-colors">
                  venturegeooficial@gmail.com
                </a>
              </li>
              <li className="text-neutral-400">
                Disponível 24/7 via chat
              </li>
            </ul>
          </div>
        </div>

        {/* LGPD Notice */}
        <div className="border-t border-neutral-800 pt-6 mt-6">
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 text-xs text-neutral-400 space-y-2">
            <p className="font-semibold text-neutral-300">📋 Conformidade LGPD</p>
            <p>
              Conforme a Lei Geral de Proteção de Dados (LGPD), garantimos que seus dados pessoais são tratados com segurança e transparência. Para mais informações sobre como coletamos, usamos e protegemos seus dados, consulte nossa{' '}
              <a href="#privacy" className="text-accent-lime hover:underline">
                Política de Privacidade
              </a>
              .
            </p>
            <p>
              Você tem o direito de acessar, corrigir, deletar ou portar seus dados. Para exercer esses direitos, entre em contato através de{' '}
              <a href="mailto:venturegeooficial@gmail.com" className="text-accent-lime hover:underline">
                venturegeooficial@gmail.com
              </a>
              .
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-neutral-800 mt-6 pt-6 text-center text-sm text-neutral-500">
          <p>
            &copy; {new Date().getFullYear()} VentureGeo. Todos os direitos reservados. | Desenvolvido por Leonardo Souza Bastos
          </p>
        </div>
      </div>
    </footer>
  )
}
