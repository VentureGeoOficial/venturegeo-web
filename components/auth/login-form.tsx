'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail, Lock, Eye, EyeOff, Chrome } from 'lucide-react'

interface LoginFormProps {
  onLoginSuccess: (email: string) => void
  onSwitchToSignup: () => void
  onForgotPassword: () => void
}

export function LoginForm({ onLoginSuccess, onSwitchToSignup, onForgotPassword }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!email || !password) {
      setError('Por favor, preencha todos os campos')
      return
    }

    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      if (email && password.length >= 6) {
        onLoginSuccess(email)
      } else {
        setError('Credenciais inválidas. Tente novamente.')
      }
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <CardTitle className="text-3xl">Bem-vindo</CardTitle>
          <CardDescription>Faça login para acessar o Territory Run</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email field */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-neutral-300">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                <Input
                  id="email"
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
              <label htmlFor="password" className="text-sm font-medium text-neutral-300">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-accent-blue" />
                <Input
                  id="password"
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
            </div>

            {error && (
              <div className="bg-red-900/50 border border-red-700 text-red-200 text-sm rounded p-3">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 justify-between text-sm">
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-accent-blue hover:text-accent-lime transition-colors"
              >
                Esqueceu a senha?
              </button>
            </div>

            {/* Login button */}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Entrando...' : 'Entrar'}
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

          {/* Social login */}
          <Button variant="secondary" className="w-full gap-2">
            <Chrome className="h-4 w-4" />
            Entrar com Google
          </Button>

          {/* Sign up link */}
          <div className="text-center text-sm">
            <span className="text-neutral-400">Não tem conta? </span>
            <button
              onClick={onSwitchToSignup}
              className="text-accent-lime hover:text-yellow-300 font-medium transition-colors"
            >
              Cadastre-se
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
