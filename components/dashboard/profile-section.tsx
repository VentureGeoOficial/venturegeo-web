'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { User, Mail, IdCard, Upload } from 'lucide-react'

interface ProfileSectionProps {
  userEmail: string
}

export function ProfileSection({ userEmail }: ProfileSectionProps) {
  const [formData, setFormData] = useState({
    name: 'João Silva',
    email: userEmail,
    cpf: '123.456.789-00',
    photo: null as File | null,
  })

  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFormData(prev => ({ ...prev, photo: e.target.files![0] }))
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    setTimeout(() => {
      setIsEditing(false)
      setIsSaving(false)
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardHeader>
          <CardTitle>Dados Pessoais</CardTitle>
          <CardDescription>Informações da sua conta no Territory Run</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Photo section */}
          <div className="flex items-end gap-6">
            <div className="relative w-20 h-20 bg-gradient-to-br from-accent-lime to-accent-blue rounded-lg flex items-center justify-center text-white text-3xl border-2 border-neutral-700">
              🦊
            </div>
            {isEditing && (
              <label className="cursor-pointer">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
                <div className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-700 rounded hover:border-accent-blue transition-colors">
                  <Upload className="h-4 w-4 text-accent-blue" />
                  <span className="text-sm">Alterar foto</span>
                </div>
              </label>
            )}
          </div>

          {/* Form fields */}
          <div className="space-y-4">
            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-300">
                Nome Completo
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                <Input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="pl-10 disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="Nome completo"
                />
              </div>
            </div>

            {/* Email (read-only) */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-300">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  disabled
                  className="pl-10 disabled:opacity-60 disabled:cursor-not-allowed bg-neutral-950"
                  placeholder="Email"
                />
              </div>
              <p className="text-xs text-neutral-500">Email não pode ser alterado</p>
            </div>

            {/* CPF (read-only) */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-300">
                CPF
              </label>
              <div className="relative">
                <IdCard className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                <Input
                  name="cpf"
                  type="text"
                  value={formData.cpf}
                  disabled
                  className="pl-10 disabled:opacity-60 disabled:cursor-not-allowed bg-neutral-950"
                  placeholder="CPF"
                />
              </div>
              <p className="text-xs text-neutral-500">CPF não pode ser alterado</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 justify-end">
            {isEditing ? (
              <>
                <Button
                  variant="ghost"
                  onClick={() => setIsEditing(false)}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                >
                  {isSaving ? 'Salvando...' : 'Salvar Alterações'}
                </Button>
              </>
            ) : (
              <Button
                variant="secondary"
                onClick={() => setIsEditing(true)}
              >
                Editar Perfil
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
