'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Lock, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export function SecuritySection() {
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const [passwordForm, setPasswordForm] = useState({
    current: '',
    new: '',
    confirm: '',
  })
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  })
  const [passwordError, setPasswordError] = useState('')
  const [passwordSuccess, setPasswordSuccess] = useState(false)

  const handlePasswordChange = async () => {
    setPasswordError('')
    setPasswordSuccess(false)

    if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
      setPasswordError('Por favor, preencha todos os campos')
      return
    }

    if (passwordForm.new !== passwordForm.confirm) {
      setPasswordError('As novas senhas não coincidem')
      return
    }

    if (passwordForm.new.length < 6) {
      setPasswordError('A senha deve ter pelo menos 6 caracteres')
      return
    }

    // Simulate API call
    setTimeout(() => {
      setPasswordSuccess(true)
      setPasswordForm({ current: '', new: '', confirm: '' })
      setTimeout(() => {
        setIsChangingPassword(false)
        setPasswordSuccess(false)
      }, 2000)
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Segurança da Conta</CardTitle>
          <CardDescription>Gerencie a segurança da sua conta no Territory Run</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Change password */}
          <div>
            <h3 className="text-sm font-semibold text-accent-lime mb-4">Alterar Senha</h3>
            <Dialog open={isChangingPassword} onOpenChange={setIsChangingPassword}>
              <DialogTrigger asChild>
                <Button variant="secondary" className="gap-2">
                  <Lock className="h-4 w-4" />
                  Alterar Senha
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Alterar Senha</DialogTitle>
                  <DialogDescription>
                    Escolha uma senha segura com pelo menos 6 caracteres
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  {/* Current password */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-300">
                      Senha Atual
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                      <Input
                        type={showPasswords.current ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={passwordForm.current}
                        onChange={(e) =>
                          setPasswordForm(prev => ({ ...prev, current: e.target.value }))
                        }
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowPasswords(prev => ({ ...prev, current: !prev.current }))
                        }
                        className="absolute right-3 top-3 text-accent-blue hover:text-accent-lime"
                      >
                        {showPasswords.current ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* New password */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-300">
                      Nova Senha
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                      <Input
                        type={showPasswords.new ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={passwordForm.new}
                        onChange={(e) =>
                          setPasswordForm(prev => ({ ...prev, new: e.target.value }))
                        }
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowPasswords(prev => ({ ...prev, new: !prev.new }))
                        }
                        className="absolute right-3 top-3 text-accent-blue hover:text-accent-lime"
                      >
                        {showPasswords.new ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Confirm password */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-300">
                      Confirmar Senha
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                      <Input
                        type={showPasswords.confirm ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={passwordForm.confirm}
                        onChange={(e) =>
                          setPasswordForm(prev => ({ ...prev, confirm: e.target.value }))
                        }
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowPasswords(prev => ({ ...prev, confirm: !prev.confirm }))
                        }
                        className="absolute right-3 top-3 text-accent-blue hover:text-accent-lime"
                      >
                        {showPasswords.confirm ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Messages */}
                  {passwordError && (
                    <div className="flex gap-2 text-red-400 text-sm bg-red-900/20 border border-red-900/50 rounded p-3">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      {passwordError}
                    </div>
                  )}

                  {passwordSuccess && (
                    <div className="flex gap-2 text-accent-lime text-sm bg-accent-lime/10 border border-accent-lime/30 rounded p-3">
                      <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      Senha alterada com sucesso!
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 justify-end pt-4">
                    <Button
                      variant="ghost"
                      onClick={() => setIsChangingPassword(false)}
                    >
                      Cancelar
                    </Button>
                    <Button onClick={handlePasswordChange}>
                      Alterar Senha
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Other security options */}
          <div className="space-y-3 pt-6 border-t border-neutral-800">
            <h3 className="text-sm font-semibold text-accent-lime">Outras Opções de Segurança</h3>

            <div className="space-y-2">
              <div className="p-4 rounded-lg bg-neutral-900 border border-neutral-800">
                <p className="font-medium text-white mb-2">Autenticação de Dois Fatores</p>
                <p className="text-sm text-neutral-400 mb-3">
                  Adicione uma camada extra de segurança à sua conta
                </p>
                <Button variant="outline" size="sm">
                  Configurar 2FA
                </Button>
              </div>

              <div className="p-4 rounded-lg bg-neutral-900 border border-neutral-800">
                <p className="font-medium text-white mb-2">Dispositivos Conectados</p>
                <p className="text-sm text-neutral-400 mb-3">
                  Gerencie os dispositivos que acessam sua conta
                </p>
                <Button variant="outline" size="sm">
                  Ver Dispositivos
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
