'use client'

import { useState, useEffect } from 'react'
import { Mail, Lock, Eye, EyeOff, Check, X, ChevronRight, Menu, X as CloseIcon, LogOut, Settings, Home, Shield, HelpCircle, MessageSquare, Star, Info, AlertTriangle } from 'lucide-react'

type AuthState = 'splash' | 'login' | 'signup' | 'recovery' | 'dashboard'
type DashboardTab = 'profile' | 'notifications' | 'security' | 'faq' | 'support' | 'rating' | 'about'

// ==================== SPLASH SCREEN ====================
function SplashScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center justify-center overflow-hidden">
      <div className="text-center space-y-8 animate-fade-in">
        <div className="relative w-32 h-32 mx-auto">
          {/* Compass Background */}
          <div className="absolute inset-0 border-4 border-accent-lime rounded-full opacity-30 animate-spin-slow" />
          <div className="absolute inset-0 border-2 border-accent-blue rounded-full opacity-20 animate-spin-reverse" />
          
          {/* Logo Text as placeholder */}
          <div className="absolute inset-0 flex items-center justify-center text-4xl font-black text-accent-lime">
            🦊
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-5xl font-black text-white tracking-tight">
            VENTURE<span className="text-accent-lime">GEO</span>
          </h1>
          <p className="text-accent-blue text-lg font-medium">Territory Run</p>
        </div>

        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 bg-accent-lime rounded-full animate-bounce" />
          <div className="w-2 h-2 bg-accent-blue rounded-full animate-bounce animation-delay-200" />
          <div className="w-2 h-2 bg-accent-lime rounded-full animate-bounce animation-delay-400" />
        </div>
      </div>
    </div>
  )
}

// ==================== LOGIN FORM ====================
function LoginForm({
  onLoginSuccess,
  onSwitchToSignup,
  onForgotPassword,
}: {
  onLoginSuccess: (email: string) => void
  onSwitchToSignup: () => void
  onForgotPassword: () => void
}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = () => {
    const newErrors: typeof errors = {}
    if (!email) newErrors.email = 'Email é obrigatório'
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email inválido'
    if (!password) newErrors.password = 'Senha é obrigatória'
    else if (password.length < 6) newErrors.password = 'Senha deve ter no mínimo 6 caracteres'
    return newErrors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      onLoginSuccess(email)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-black text-white">
            VENTURE<span className="text-accent-lime">GEO</span>
          </h1>
          <p className="text-accent-blue">Bem-vindo de volta!</p>
        </div>

        {/* Form Card */}
        <div className="bg-primary-dark rounded-xl p-8 space-y-6 border border-accent-lime/20">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-accent-blue" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors({ ...errors, email: undefined })
                  }}
                  placeholder="seu@email.com"
                  className={`w-full pl-10 pr-4 py-2 bg-primary border-2 rounded-lg text-white placeholder-gray-500 transition-colors ${
                    errors.email ? 'border-red-500' : 'border-accent-lime focus:border-accent-blue'
                  } focus:outline-none`}
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-accent-blue" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errors.password) setErrors({ ...errors, password: undefined })
                  }}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-12 py-2 bg-primary border-2 rounded-lg text-white placeholder-gray-500 transition-colors ${
                    errors.password ? 'border-red-500' : 'border-accent-lime focus:border-accent-blue'
                  } focus:outline-none`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-accent-blue hover:text-accent-lime transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            {/* Forgot Password */}
            <button
              type="button"
              onClick={onForgotPassword}
              className="text-sm text-accent-blue hover:text-accent-lime transition-colors"
            >
              Esqueceu sua senha?
            </button>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-accent-lime text-primary font-bold py-3 rounded-lg hover:bg-yellow-400 disabled:opacity-50 transition-all mt-6"
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-accent-lime/30" />
            <span className="text-sm text-accent-blue">OU</span>
            <div className="flex-1 h-px bg-accent-lime/30" />
          </div>

          {/* Google Login */}
          <button className="w-full flex items-center justify-center gap-2 bg-primary border-2 border-accent-blue text-accent-blue font-semibold py-2 rounded-lg hover:bg-accent-blue/10 transition-colors">
            <span>🔵</span> Entrar com Google
          </button>
        </div>

        {/* Sign Up Link */}
        <div className="text-center">
          <p className="text-gray-400">
            Não tem conta?{' '}
            <button
              onClick={onSwitchToSignup}
              className="text-accent-lime hover:text-accent-blue font-semibold transition-colors"
            >
              Criar Conta
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

// ==================== SIGNUP FORM ====================
function SignupForm({
  onSignupSuccess,
  onSwitchToLogin,
}: {
  onSignupSuccess: (email: string) => void
  onSwitchToLogin: () => void
}) {
  const [formData, setFormData] = useState({ email: '', password: '', confirmPassword: '', acceptTerms: false })
  const [showPassword, setShowPassword] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const calculatePasswordStrength = (pwd: string) => {
    let strength = 0
    if (pwd.length >= 8) strength++
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength++
    if (/[0-9]/.test(pwd)) strength++
    if (/[^a-zA-Z0-9]/.test(pwd)) strength++
    if (pwd.length >= 12) strength++
    setPasswordStrength(strength)
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pwd = e.target.value
    setFormData({ ...formData, password: pwd })
    calculatePasswordStrength(pwd)
  }

  const getPasswordStrengthLabel = () => {
    const labels = ['Muito Fraca', 'Fraca', 'Média', 'Forte', 'Muito Forte']
    return labels[passwordStrength - 1] || 'Muito Fraca'
  }

  const getPasswordStrengthColor = () => {
    const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-lime-500', 'bg-accent-lime']
    return colors[passwordStrength - 1] || 'bg-red-500'
  }

  const validateForm = () => {
    const newErrors: typeof errors = {}
    if (!formData.email) newErrors.email = 'Email é obrigatório'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido'
    if (!formData.password) newErrors.password = 'Senha é obrigatória'
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Senhas não correspondem'
    if (!formData.acceptTerms) newErrors.acceptTerms = 'Você deve aceitar os termos'
    return newErrors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setTimeout(() => onSignupSuccess(formData.email), 1500)
  }

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-black text-white">
            VENTURE<span className="text-accent-lime">GEO</span>
          </h1>
          <p className="text-accent-blue">Crie sua conta</p>
        </div>

        <div className="bg-primary-dark rounded-xl p-8 space-y-4 border border-accent-lime/20">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seu@email.com"
                className="w-full px-4 py-2 bg-primary border-2 border-accent-lime rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Password with Strength Meter */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Senha</label>
              <div className="relative mb-2">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handlePasswordChange}
                  placeholder="••••••••"
                  className="w-full pl-4 pr-12 py-2 bg-primary border-2 border-accent-lime rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-accent-blue"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              
              {/* Strength Meter */}
              <div className="space-y-2">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className={`h-2 flex-1 rounded-full ${i <= passwordStrength ? getPasswordStrengthColor() : 'bg-gray-600'}`}
                    />
                  ))}
                </div>
                <p className="text-xs text-accent-blue">Força: {getPasswordStrengthLabel()}</p>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Confirmar Senha</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="••••••••"
                className="w-full px-4 py-2 bg-primary border-2 border-accent-lime rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue"
              />
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={formData.acceptTerms}
                onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                className="mt-1 w-4 h-4 accent-accent-lime"
              />
              <label className="text-sm text-gray-300">
                Aceito os <span className="text-accent-lime cursor-pointer hover:underline">Termos de Uso</span> e a{' '}
                <span className="text-accent-blue cursor-pointer hover:underline">Política de Privacidade</span>
              </label>
            </div>
            {errors.acceptTerms && <p className="text-red-500 text-sm">{errors.acceptTerms}</p>}

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-accent-lime text-primary font-bold py-3 rounded-lg hover:bg-yellow-400 transition-all mt-6"
            >
              Criar Conta
            </button>
          </form>
        </div>

        <div className="text-center">
          <p className="text-gray-400">
            Já tem conta?{' '}
            <button onClick={onSwitchToLogin} className="text-accent-lime hover:text-accent-blue font-semibold">
              Fazer Login
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

// ==================== PASSWORD RECOVERY ====================
function PasswordRecovery({
  onBackToLogin,
  onSuccess,
}: {
  onBackToLogin: () => void
  onSuccess: () => void
}) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setSubmitted(true)
      setIsLoading(false)
    }, 1000)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center space-y-6">
          <div className="bg-accent-lime/20 w-16 h-16 mx-auto rounded-full flex items-center justify-center border-2 border-accent-lime">
            <Check className="w-8 h-8 text-accent-lime" />
          </div>
          <h2 className="text-2xl font-bold text-accent-lime">Email Enviado com Sucesso!</h2>
          <p className="text-gray-300">
            Verifique seu email <span className="text-accent-blue font-semibold">{email}</span> para recuperar sua senha.
          </p>
          <button
            onClick={onSuccess}
            className="w-full bg-accent-lime text-primary font-bold py-3 rounded-lg hover:bg-yellow-400"
          >
            Voltar ao Login
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <button
          onClick={onBackToLogin}
          className="flex items-center gap-2 text-accent-blue hover:text-accent-lime transition-colors"
        >
          ← Voltar
        </button>

        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-white">Recuperar Senha</h1>
          <p className="text-gray-400">Informe seu email para receber um link de recuperação</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-primary-dark rounded-xl p-8 space-y-4 border border-accent-lime/20">
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="seu@email.com"
              className="w-full px-4 py-2 bg-primary border-2 border-accent-lime rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !email}
            className="w-full bg-accent-lime text-primary font-bold py-3 rounded-lg hover:bg-yellow-400 disabled:opacity-50 transition-all"
          >
            {isLoading ? 'Enviando...' : 'Enviar Link de Recuperação'}
          </button>
        </form>
      </div>
    </div>
  )
}

// ==================== DASHBOARD COMPONENTS ====================
function DashboardHeader({ sidebarOpen, setSidebarOpen }: { sidebarOpen: boolean; setSidebarOpen: (open: boolean) => void }) {
  return (
    <header className="bg-primary-dark border-b border-accent-lime/20 px-4 py-4 md:px-8 flex items-center justify-between sticky top-0 z-40">
      <h1 className="text-2xl font-bold text-accent-lime">Territory Run</h1>
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden text-accent-blue hover:text-accent-lime"
      >
        {sidebarOpen ? <CloseIcon className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>
    </header>
  )
}

function DashboardSidebar({
  activeTab,
  onTabChange,
  onLogout,
  isOpen,
}: {
  activeTab: DashboardTab
  onTabChange: (tab: DashboardTab) => void
  onLogout: () => void
  isOpen: boolean
}) {
  const menuItems = [
    { id: 'profile', label: 'Minha Conta', icon: '👤' },
    { id: 'notifications', label: 'Notificações', icon: '🔔' },
    { id: 'security', label: 'Segurança', icon: '🔒' },
    { id: 'faq', label: 'FAQ', icon: '❓' },
    { id: 'support', label: 'Suporte', icon: '💬' },
    { id: 'rating', label: 'Avaliação', icon: '⭐' },
    { id: 'about', label: 'Sobre', icon: 'ℹ️' },
  ] as const

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 md:hidden z-30" onClick={() => {}} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 w-64 h-screen bg-primary-dark border-r border-accent-lime/20 flex flex-col transition-all z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-accent-lime/20 flex items-center gap-3">
          <span className="text-3xl">🦊</span>
          <div>
            <p className="font-black text-white text-lg">VENTURE<span className="text-accent-lime">GEO</span></p>
            <p className="text-xs text-accent-blue">Territory Run</p>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id
                  ? 'bg-accent-lime text-primary font-bold'
                  : 'text-gray-300 hover:text-accent-lime hover:bg-primary/50'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
              {activeTab === item.id && <ChevronRight className="w-4 h-4 ml-auto" />}
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-accent-lime/20">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-4 py-3 bg-red-900/30 text-red-400 hover:bg-red-900/50 rounded-lg font-semibold transition-all"
          >
            <LogOut className="w-5 h-5" />
            Sair
          </button>
        </div>
      </aside>
    </>
  )
}

// Profile Section
function ProfileSection({ userEmail, userName, onNameChange }: { userEmail: string; userName: string; onNameChange: (name: string) => void }) {
  const [name, setName] = useState(userName)
  const [edited, setEdited] = useState(false)

  const handleSave = () => {
    onNameChange(name)
    setEdited(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-accent-lime mb-2">Minha Conta</h2>
        <p className="text-gray-400">Gerencie seus dados pessoais e preferências</p>
      </div>

      <div className="bg-primary-dark rounded-xl p-6 border border-accent-lime/20 space-y-6">
        {/* Avatar Section */}
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-accent-lime to-accent-blue rounded-full flex items-center justify-center text-4xl">
            🦊
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Foto de Perfil</h3>
            <p className="text-sm text-gray-400 mb-3">Alterar sua imagem de perfil</p>
            <button className="px-4 py-2 bg-accent-blue text-primary font-semibold rounded-lg hover:bg-cyan-400 transition-colors">
              Upload Foto
            </button>
          </div>
        </div>

        <div className="border-t border-accent-lime/20 pt-6 space-y-4">
          {/* Nome */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Nome Completo</label>
            {edited ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 px-4 py-2 bg-primary border-2 border-accent-lime rounded-lg text-white focus:outline-none focus:border-accent-blue"
                />
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-accent-lime text-primary font-bold rounded-lg hover:bg-yellow-400"
                >
                  Salvar
                </button>
                <button
                  onClick={() => {
                    setName(userName)
                    setEdited(false)
                  }}
                  className="px-4 py-2 bg-gray-600 text-white font-bold rounded-lg hover:bg-gray-700"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between bg-primary p-3 rounded-lg">
                <p className="text-white">{name || 'Seu Nome'}</p>
                <button
                  onClick={() => setEdited(true)}
                  className="text-accent-blue hover:text-accent-lime"
                >
                  ✏️
                </button>
              </div>
            )}
          </div>

          {/* Email (Read-only) */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Email</label>
            <div className="bg-primary p-3 rounded-lg flex items-center justify-between">
              <p className="text-gray-300">{userEmail}</p>
              <Lock className="w-4 h-4 text-accent-blue" />
            </div>
            <p className="text-xs text-gray-500 mt-1">Email protegido e não pode ser alterado</p>
          </div>

          {/* CPF (Read-only) */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">CPF</label>
            <div className="bg-primary p-3 rounded-lg flex items-center justify-between">
              <p className="text-gray-300">•••.•••.•••-••</p>
              <Lock className="w-4 h-4 text-accent-blue" />
            </div>
            <p className="text-xs text-gray-500 mt-1">CPF protegido por segurança</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Notifications Section
function NotificationsSection() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [whatsappNotifications, setWhatsappNotifications] = useState(false)
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'event'>('daily')

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-accent-lime">Notificações</h2>

      <div className="bg-primary-dark rounded-xl p-6 border border-accent-lime/20 space-y-6">
        {/* App Notifications */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-white">Notificações do App</h3>
            <p className="text-sm text-gray-400">Receber notificações no app</p>
          </div>
          <button
            onClick={() => setNotificationsEnabled(!notificationsEnabled)}
            className={`w-12 h-7 rounded-full transition-all ${notificationsEnabled ? 'bg-accent-lime' : 'bg-gray-600'}`}
          >
            <div
              className={`w-6 h-6 rounded-full bg-white transition-transform ${notificationsEnabled ? 'translate-x-5' : 'translate-x-1'}`}
            />
          </button>
        </div>

        <div className="border-t border-accent-lime/20 pt-6 space-y-4">
          {/* Email Notifications */}
          <div className="flex items-center justify-between">
            <label className="text-white font-semibold">Notificações por Email</label>
            <button
              onClick={() => setEmailNotifications(!emailNotifications)}
              className={`w-12 h-7 rounded-full transition-all ${emailNotifications ? 'bg-accent-lime' : 'bg-gray-600'}`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white transition-transform ${emailNotifications ? 'translate-x-5' : 'translate-x-1'}`}
              />
            </button>
          </div>

          {/* WhatsApp Notifications */}
          <div className="flex items-center justify-between">
            <label className="text-white font-semibold">Notificações por WhatsApp</label>
            <button
              onClick={() => setWhatsappNotifications(!whatsappNotifications)}
              className={`w-12 h-7 rounded-full transition-all ${whatsappNotifications ? 'bg-accent-lime' : 'bg-gray-600'}`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white transition-transform ${whatsappNotifications ? 'translate-x-5' : 'translate-x-1'}`}
              />
            </button>
          </div>
        </div>

        <div className="border-t border-accent-lime/20 pt-6">
          <label className="block text-sm font-semibold text-white mb-3">Frequência de Notificações</label>
          <div className="space-y-2">
            {['daily', 'weekly', 'event'].map((opt) => (
              <label key={opt} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="frequency"
                  value={opt}
                  checked={frequency === opt}
                  onChange={(e) => setFrequency(e.target.value as typeof frequency)}
                  className="w-4 h-4 accent-accent-lime"
                />
                <span className="text-white capitalize">
                  {opt === 'daily' ? 'Diariamente' : opt === 'weekly' ? 'Semanalmente' : 'Apenas em Eventos'}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Security Section
function SecuritySection() {
  const [showPasswordChange, setShowPasswordChange] = useState(false)
  const [showTwoFactor, setShowTwoFactor] = useState(false)
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-accent-lime">Segurança</h2>

      <div className="bg-primary-dark rounded-xl p-6 border border-accent-lime/20 space-y-6">
        {/* Password Policy */}
        <div className="space-y-4">
          <h3 className="font-bold text-white text-lg">Políticas de Senha</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <Check className="w-5 h-5 text-accent-lime" /> Mínimo 8 caracteres
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5 h-5 text-accent-lime" /> Incluir letras maiúsculas e minúsculas
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5 h-5 text-accent-lime" /> Incluir números
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5 h-5 text-accent-lime" /> Incluir caracteres especiais (!@#$%^&*)
            </li>
          </ul>
        </div>

        <div className="border-t border-accent-lime/20 pt-6 space-y-4">
          {/* Change Password */}
          <div>
            <button
              onClick={() => setShowPasswordChange(!showPasswordChange)}
              className="w-full flex items-center justify-between px-4 py-3 bg-primary rounded-lg hover:bg-primary/80 transition-all"
            >
              <span className="font-bold text-white">Alterar Senha</span>
              <ChevronRight className={`w-5 h-5 text-accent-blue transition-transform ${showPasswordChange ? 'rotate-90' : ''}`} />
            </button>
            {showPasswordChange && (
              <div className="mt-4 p-4 bg-primary rounded-lg space-y-3">
                <input type="password" placeholder="Senha atual" className="w-full px-4 py-2 bg-primary-dark border-2 border-accent-lime rounded-lg text-white placeholder-gray-500 focus:outline-none" />
                <input type="password" placeholder="Nova senha" className="w-full px-4 py-2 bg-primary-dark border-2 border-accent-lime rounded-lg text-white placeholder-gray-500 focus:outline-none" />
                <input type="password" placeholder="Confirmar nova senha" className="w-full px-4 py-2 bg-primary-dark border-2 border-accent-lime rounded-lg text-white placeholder-gray-500 focus:outline-none" />
                <button className="w-full bg-accent-lime text-primary font-bold py-2 rounded-lg hover:bg-yellow-400">
                  Atualizar Senha
                </button>
              </div>
            )}
          </div>

          {/* Two Factor Authentication */}
          <div>
            <button
              onClick={() => setShowTwoFactor(!showTwoFactor)}
              className="w-full flex items-center justify-between px-4 py-3 bg-primary rounded-lg hover:bg-primary/80 transition-all"
            >
              <span className="font-bold text-white">Autenticação de Dois Fatores</span>
              <ChevronRight className={`w-5 h-5 text-accent-blue transition-transform ${showTwoFactor ? 'rotate-90' : ''}`} />
            </button>
            {showTwoFactor && (
              <div className="mt-4 p-4 bg-primary rounded-lg space-y-3">
                <p className="text-sm text-gray-300">Status: {twoFactorEnabled ? 'Ativado ✓' : 'Desativado'}</p>
                <button
                  onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                  className={`w-full py-2 rounded-lg font-bold ${twoFactorEnabled ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-accent-blue text-primary hover:bg-cyan-400'}`}
                >
                  {twoFactorEnabled ? 'Desativar 2FA' : 'Ativar 2FA'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// FAQ Section
function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const faqs = [
    {
      question: 'Como conquisto um novo território?',
      answer: 'Para conquistar um território, você deve chegar ao local usando o GPS, cumprir o desafio proposto e marcar como conquistado no app.'
    },
    {
      question: 'Posso perder um território que já conquistei?',
      answer: 'Sim, se outro jogador conquistar o mesmo território, você perde os pontos associados. Fique atento aos seus territórios!'
    },
    {
      question: 'Como funcionam os pontos e as recompensas?',
      answer: 'Você ganha pontos ao conquistar territórios, completar desafios e participar de eventos. Os pontos podem ser trocados por recompensas no ranking.'
    },
    {
      question: 'Posso jogar com meus amigos?',
      answer: 'Sim! Você pode criar times, convidar amigos e competir juntos em ligas especiais.'
    },
    {
      question: 'O que são desafios especiais?',
      answer: 'Desafios especiais são atividades extras que oferecem mais pontos. Aparecem periodicamente e têm limite de tempo.'
    },
    {
      question: 'Como faço para subir no ranking?',
      answer: 'Ganhe mais pontos conquistando territórios, completando desafios e participando de eventos. O ranking é atualizado em tempo real.'
    },
    {
      question: 'Há alguma restrição de horário para jogar?',
      answer: 'Não! Você pode jogar a qualquer hora do dia ou da noite. O app funciona 24 horas por dia.'
    },
    {
      question: 'Como funciona o sistema de badges?',
      answer: 'Você ganha badges ao atingir milestones específicos. Colecione-os para demonstrar seu progresso na comunidade.'
    },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-accent-lime">Perguntas Frequentes</h2>

      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-primary-dark rounded-xl border border-accent-lime/20 overflow-hidden">
            <button
              onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
              className="w-full flex items-center justify-between px-6 py-4 hover:bg-primary/50 transition-all"
            >
              <span className="font-semibold text-white text-left">{faq.question}</span>
              <ChevronRight className={`w-5 h-5 text-accent-blue flex-shrink-0 transition-transform ${openFAQ === i ? 'rotate-90' : ''}`} />
            </button>
            {openFAQ === i && (
              <div className="px-6 py-4 bg-primary/50 border-t border-accent-lime/20 text-gray-300">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// Support Section
function SupportSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-accent-lime">Fale Conosco</h2>

      <div className="grid md:grid-cols-3 gap-4">
        {/* Email */}
        <a
          href="mailto:venturegeooficial@gmail.com"
          className="bg-primary-dark rounded-xl p-6 border border-accent-lime/20 hover:border-accent-lime transition-all space-y-3 text-center"
        >
          <div className="text-4xl">📧</div>
          <h3 className="font-bold text-white">Email</h3>
          <p className="text-sm text-gray-400">venturegeooficial@gmail.com</p>
          <p className="text-xs text-accent-blue">Resposta em até 24h</p>
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/5585999999999"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary-dark rounded-xl p-6 border border-accent-lime/20 hover:border-accent-blue transition-all space-y-3 text-center"
        >
          <div className="text-4xl">💬</div>
          <h3 className="font-bold text-white">WhatsApp</h3>
          <p className="text-sm text-gray-400">(85) 99999-9999</p>
          <p className="text-xs text-accent-blue">Resposta em até 2h</p>
        </a>

        {/* Chat */}
        <button className="bg-primary-dark rounded-xl p-6 border border-accent-lime/20 hover:border-accent-lime transition-all space-y-3 text-center">
          <div className="text-4xl">💭</div>
          <h3 className="font-bold text-white">Chat</h3>
          <p className="text-sm text-gray-400">Suporte ao vivo</p>
          <p className="text-xs text-accent-blue">Resposta imediata</p>
        </button>
      </div>
    </div>
  )
}

// Rating Section
function RatingSection() {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (rating > 0) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setRating(0)
        setComment('')
      }, 2000)
    }
  }

  if (submitted) {
    return (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-accent-lime">Avaliação</h2>
        <div className="bg-primary-dark rounded-xl p-8 text-center space-y-4 border border-accent-lime/20">
          <Check className="w-16 h-16 text-accent-lime mx-auto" />
          <h3 className="text-2xl font-bold text-accent-lime">Obrigado!</h3>
          <p className="text-gray-300">Sua avaliação foi registrada com sucesso</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-accent-lime">Nos Avalie</h2>

      <div className="bg-primary-dark rounded-xl p-8 space-y-6 border border-accent-lime/20">
        <p className="text-center text-gray-300 mb-6">O que você achou do Territory Run?</p>

        {/* Star Rating */}
        <div className="flex justify-center gap-4 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className={`text-4xl transition-transform hover:scale-125 ${star <= rating ? 'text-accent-lime scale-110' : 'text-gray-600'}`}
            >
              ★
            </button>
          ))}
        </div>

        {/* Comment */}
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Deixe um comentário... (opcional)"
          className="w-full h-24 px-4 py-3 bg-primary border-2 border-accent-lime rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue resize-none"
        />

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={rating === 0}
          className="w-full bg-accent-lime text-primary font-bold py-3 rounded-lg hover:bg-yellow-400 disabled:opacity-50 transition-all"
        >
          Enviar Avaliação
        </button>
      </div>
    </div>
  )
}

// About Section
function AboutSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-accent-lime">Sobre</h2>

      <div className="bg-primary-dark rounded-xl p-8 space-y-6 border border-accent-lime/20">
        <div className="text-center space-y-2 mb-6">
          <p className="text-4xl">🦊</p>
          <h3 className="text-2xl font-bold text-white">Territory Run v2.0</h3>
          <p className="text-accent-blue">Plataforma de Geotecnologia Esportiva</p>
        </div>

        <div className="space-y-4 text-gray-300 text-sm">
          <p>
            <strong className="text-accent-lime">Territory Run</strong> é uma plataforma inovadora que combina tecnologia geográfica com gamificação para tornar a exploração territorial uma aventura emocionante.
          </p>

          <div>
            <p className="font-bold text-white mb-2">Desenvolvedor:</p>
            <p>Leonardo Souza Bastos</p>
          </div>

          <div>
            <p className="font-bold text-white mb-2">Tecnologias Utilizadas:</p>
            <ul className="space-y-1">
              <li>• Next.js 16 + React 19</li>
              <li>• TypeScript</li>
              <li>• Tailwind CSS</li>
              <li>• Firebase/Supabase (Integração)</li>
              <li>• Google Maps API</li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-white mb-2">Versão:</p>
            <p>2.0.0 - Fase 2 (Autenticação e Configurações)</p>
          </div>
        </div>

        <div className="border-t border-accent-lime/20 pt-6">
          <button className="w-full px-4 py-2 bg-accent-blue text-primary font-semibold rounded-lg hover:bg-cyan-400 transition-colors">
            Verificar Atualizações
          </button>
        </div>
      </div>
    </div>
  )
}

// Footer with LGPD
function Footer() {
  return (
    <footer className="bg-primary-dark border-t border-accent-lime/20 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 md:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-accent-lime mb-4">VentureGeo</h3>
            <p className="text-sm text-gray-400">Plataforma de geotecnologia esportiva com gamificação</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Produto</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-accent-lime">Características</a></li>
              <li><a href="#" className="hover:text-accent-lime">Preços</a></li>
              <li><a href="#" className="hover:text-accent-lime">Segurança</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Empresa</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-accent-lime">Sobre</a></li>
              <li><a href="#" className="hover:text-accent-lime">Blog</a></li>
              <li><a href="#" className="hover:text-accent-lime">Contato</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-accent-lime">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-accent-lime">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-accent-lime">LGPD</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-accent-lime/20 pt-8">
          <div className="bg-accent-blue/10 rounded-lg p-4 mb-6">
            <div className="flex gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-accent-blue flex-shrink-0" />
              <h4 className="font-bold text-accent-blue">Aviso LGPD</h4>
            </div>
            <p className="text-sm text-gray-300">
              De acordo com a Lei Geral de Proteção de Dados (LGPD), seus dados pessoais são protegidos e utilizados apenas para melhorar sua experiência. 
              Você tem o direito de acessar, corrigir ou solicitar a exclusão de seus dados a qualquer momento.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>© 2026 VentureGeo. Todos os direitos reservados.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-accent-lime transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-accent-lime transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-accent-lime transition-colors">LGPD</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ==================== MAIN PAGE COMPONENT ====================
export default function Page() {
  const [authState, setAuthState] = useState<AuthState>('splash')
  const [userEmail, setUserEmail] = useState('')
  const [userName, setUserName] = useState('Explorador Territory')
  const [activeTab, setActiveTab] = useState<DashboardTab>('profile')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // Splash Screen
  if (authState === 'splash') {
    return <SplashScreen onComplete={() => setAuthState('login')} />
  }

  // Login
  if (authState === 'login') {
    return (
      <LoginForm
        onLoginSuccess={(email) => {
          setUserEmail(email)
          setAuthState('dashboard')
        }}
        onSwitchToSignup={() => setAuthState('signup')}
        onForgotPassword={() => setAuthState('recovery')}
      />
    )
  }

  // Signup
  if (authState === 'signup') {
    return (
      <SignupForm
        onSignupSuccess={(email) => {
          setUserEmail(email)
          setAuthState('dashboard')
        }}
        onSwitchToLogin={() => setAuthState('login')}
      />
    )
  }

  // Password Recovery
  if (authState === 'recovery') {
    return (
      <PasswordRecovery
        onBackToLogin={() => setAuthState('login')}
        onSuccess={() => setAuthState('login')}
      />
    )
  }

  // Dashboard
  return (
    <div className="min-h-screen bg-primary flex flex-col">
      <DashboardHeader sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab)
            setSidebarOpen(false)
          }}
          onLogout={() => {
            setAuthState('login')
            setUserEmail('')
            setUserName('Explorador Territory')
            setActiveTab('profile')
          }}
          isOpen={sidebarOpen}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-8 pb-24">
            <div className="max-w-4xl">
              {activeTab === 'profile' && (
                <ProfileSection
                  userEmail={userEmail}
                  userName={userName}
                  onNameChange={setUserName}
                />
              )}
              {activeTab === 'notifications' && <NotificationsSection />}
              {activeTab === 'security' && <SecuritySection />}
              {activeTab === 'faq' && <FAQSection />}
              {activeTab === 'support' && <SupportSection />}
              {activeTab === 'rating' && <RatingSection />}
              {activeTab === 'about' && <AboutSection />}
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}
