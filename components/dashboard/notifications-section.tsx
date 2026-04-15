'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Bell, Mail, MessageSquare } from 'lucide-react'

export function NotificationsSection() {
  const [preferences, setPreferences] = useState({
    appNotifications: true,
    emailNotifications: true,
    whatsappNotifications: false,
    frequency: 'event',
  })

  const handleToggle = (key: string) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleFrequencyChange = (frequency: string) => {
    setPreferences(prev => ({
      ...prev,
      frequency
    }))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Preferências de Notificações</CardTitle>
          <CardDescription>
            Controle como e quando você recebe notificações sobre territórios, desafios e eventos
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Notification channels */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-accent-lime">Canais de Notificação</h3>

            {/* App notifications */}
            <div className="flex items-center justify-between p-4 rounded-lg bg-neutral-900 border border-neutral-800">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-accent-blue" />
                <div>
                  <p className="font-medium text-white">Notificações do App</p>
                  <p className="text-sm text-neutral-400">Alertas em tempo real dentro do aplicativo</p>
                </div>
              </div>
              <Switch
                checked={preferences.appNotifications}
                onCheckedChange={() => handleToggle('appNotifications')}
              />
            </div>

            {/* Email notifications */}
            <div className="flex items-center justify-between p-4 rounded-lg bg-neutral-900 border border-neutral-800">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent-blue" />
                <div>
                  <p className="font-medium text-white">Notificações por Email</p>
                  <p className="text-sm text-neutral-400">Atualizações e resumos por e-mail</p>
                </div>
              </div>
              <Switch
                checked={preferences.emailNotifications}
                onCheckedChange={() => handleToggle('emailNotifications')}
              />
            </div>

            {/* WhatsApp notifications */}
            <div className="flex items-center justify-between p-4 rounded-lg bg-neutral-900 border border-neutral-800">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-accent-blue" />
                <div>
                  <p className="font-medium text-white">Notificações via WhatsApp</p>
                  <p className="text-sm text-neutral-400">Mensagens diretas no WhatsApp</p>
                </div>
              </div>
              <Switch
                checked={preferences.whatsappNotifications}
                onCheckedChange={() => handleToggle('whatsappNotifications')}
              />
            </div>
          </div>

          {/* Frequency */}
          <div className="space-y-4 pt-6 border-t border-neutral-800">
            <h3 className="text-sm font-semibold text-accent-lime">Frequência de Notificações</h3>

            <div className="space-y-2">
              {[
                { id: 'daily', label: 'Diariamente', description: 'Um resumo por dia' },
                { id: 'event', label: 'Por Evento', description: 'Assim que acontecer' },
                { id: 'weekly', label: 'Semanalmente', description: 'Um resumo por semana' },
              ].map((option) => (
                <label
                  key={option.id}
                  className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors hover:bg-neutral-800"
                >
                  <input
                    type="radio"
                    name="frequency"
                    value={option.id}
                    checked={preferences.frequency === option.id}
                    onChange={() => handleFrequencyChange(option.id)}
                    className="w-4 h-4 text-accent-lime cursor-pointer"
                  />
                  <div>
                    <p className="font-medium text-white">{option.label}</p>
                    <p className="text-sm text-neutral-400">{option.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Info box */}
          <div className="bg-accent-blue/10 border border-accent-blue/30 rounded-lg p-4 text-sm text-accent-blue">
            ℹ️ Suas preferências foram salvas automaticamente.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
