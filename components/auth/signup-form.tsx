'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail, Lock, User, Eye, EyeOff, Chrome, AlertCircle, CheckCircle } from 'lucide-react'

interface SignupFormProps {
  onSignupSuccess: (email: string) => void
  onSwitchToLogin: () => void
}

export function SignupForm({ onSignupSuccess, onSwitchToLogin }: SignupFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const getPasswordStrength = () => {
    let strength = 0
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++
    return strength
  }

  const strength = getPasswordStrength()
  const strengthLabels = ['Fraca', 'Razoável', 'Boa', 'Forte', 'Muito Forte']
  const strengthColors = ['bg-red-500', 'bg-yellow-500', 'bg-lime-500', 'bg-accent-lime', 'bg-accent-lime']

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name || !email || !password || !confirmPassword) {
      setError('Por favor, preencha todos os campos')
      return
    }

    if (password !== confirmPassword) {
      setError('As senhas não correspondem')
      return
    }

    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres')
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      onSignupSuccess(email)
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <CardTitle className="text-3xl">Criar Conta</CardTitle>
          <CardDescription>Comece sua jornada no Territory Run</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name field */}
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-neutral-300">
                Nome Completo
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                <Input
                  id="name"
                  type="text"
                  placeholder="João Silva"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Email field */}
            <div className="space-y-2">
              <label htmlFor="signup-email" className="text-sm font-medium text-neutral-300">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <label htmlFor="signup-password" className="text-sm font-medium text-neutral-300">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                <Input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-accent-blue hover:text-accent-lime"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              
              {/* Password strength indicator */}
              {password && (
                <div className="space-y-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full ${
                          i < strength ? strengthColors[strength - 1] : 'bg-neutral-700'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-neutral-400">
                    Força: <span className="text-accent-lime font-medium">{strengthLabels[strength]}</span>
                  </p>
                </div>
              )}
            </div>

            {/* Confirm password field */}
            <div className="space-y-2">
              <label htmlFor="confirm-password" className="text-sm font-medium text-neutral-300">
                Confirmar Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Password match indicator */}
            {confirmPassword && (
              <div className={`flex gap-2 items-center text-sm ${password === confirmPassword ? 'text-accent-lime' : 'text-red-400'}`}>
                {password === confirmPassword ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <AlertCircle className="h-4 w-4" />
                )}
                {password === confirmPassword ? 'Senhas coincidem' : 'As senhas não coincidem'}
              </div>
            )}

            {error && (
              <div className="bg-red-900/50 border border-red-700 text-red-200 text-sm rounded p-3">
                {error}
              </div>
            )}

            {/* Sign up button */}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Criando conta...' : 'Cadastrar'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-neutral-900 text-neutral-400">OU</span>
            </div>
          </div>

          {/* Social signup */}
          <Button variant="secondary" className="w-full gap-2">
            <Chrome className="h-4 w-4" />
            Cadastrar com Google
          </Button>

          {/* Login link */}
          <div className="text-center text-sm">
            <span className="text-neutral-400">Já tem uma conta? </span>
            <button
              onClick={onSwitchToLogin}
              className="text-accent-lime hover:text-yellow-300 font-medium transition-colors"
            >
              Faça login
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
