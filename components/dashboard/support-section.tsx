'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MessageSquare, Mail, Phone } from 'lucide-react'

export function SupportSection() {
  const supportChannels = [
    {
      icon: MessageSquare,
      title: 'Chat ao Vivo',
      description: 'Converse com nosso suporte em tempo real',
      action: 'Iniciar Chat',
      contact: 'Disponível 9h-20h',
    },
    {
      icon: Phone,
      title: 'WhatsApp',
      description: 'Entre em contato via WhatsApp',
      action: 'Abrir WhatsApp',
      contact: '+55 (11) 91234-5678',
    },
    {
      icon: Mail,
      title: 'Email',
      description: 'Envie sua dúvida por email',
      action: 'Enviar Email',
      contact: 'venturegeooficial@gmail.com',
    },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Fale Conosco</CardTitle>
          <CardDescription>
            Temos várias formas para você entrar em contato com nosso suporte
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {supportChannels.map((channel, index) => {
              const Icon = channel.icon
              return (
                <div
                  key={index}
                  className="border border-neutral-800 rounded-lg p-6 bg-neutral-900 hover:border-accent-lime transition-colors"
                >
                  <Icon className="h-8 w-8 text-accent-lime mb-4" />
                  <h3 className="font-semibold text-white mb-2">{channel.title}</h3>
                  <p className="text-sm text-neutral-400 mb-4">{channel.description}</p>
                  <p className="text-xs text-accent-blue mb-4">{channel.contact}</p>
                  <Button variant="secondary" size="sm" className="w-full">
                    {channel.action}
                  </Button>
                </div>
              )
            })}
          </div>

          {/* Additional support info */}
          <div className="mt-8 p-4 bg-accent-blue/10 border border-accent-blue/30 rounded-lg">
            <h3 className="text-sm font-semibold text-accent-blue mb-2">Tempo de Resposta</h3>
            <ul className="text-sm text-neutral-300 space-y-1">
              <li>📧 Email: Até 24 horas</li>
              <li>💬 Chat: Imediato (durante horário comercial)</li>
              <li>📱 WhatsApp: Até 4 horas</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
