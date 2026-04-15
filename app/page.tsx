'use client'

import { useState, useEffect } from 'react'
import { SplashScreen } from '@/components/auth/splash-screen'
import { LoginForm } from '@/components/auth/login-form'
import { SignupForm } from '@/components/auth/signup-form'
import { PasswordRecovery } from '@/components/auth/password-recovery'
import { Sidebar } from '@/components/dashboard/sidebar'
import { ProfileSection } from '@/components/dashboard/profile-section'
import { NotificationsSection } from '@/components/dashboard/notifications-section'
import { SecuritySection } from '@/components/dashboard/security-section'
import { FAQSection } from '@/components/dashboard/faq-section'
import { SupportSection } from '@/components/dashboard/support-section'
import { RatingSection } from '@/components/dashboard/rating-section'
import { AboutSection } from '@/components/dashboard/about-section'
import { AccountDeletion } from '@/components/dashboard/account-deletion'
import { Footer } from '@/components/footer'

type AuthState = 'splash' | 'login' | 'signup' | 'recovery' | 'dashboard'

export default function Page() {
  const [authState, setAuthState] = useState<AuthState>('splash')
  const [userEmail, setUserEmail] = useState('')
  const [activeTab, setActiveTab] = useState('profile')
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
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onLogout={() => {
            setAuthState('login')
            setUserEmail('')
            setActiveTab('profile')
          }}
        />

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-4 lg:p-8 overflow-y-auto">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="pt-12 lg:pt-0">
              <h1 className="text-4xl font-bold text-accent-lime mb-2">
                Bem-vindo ao Territory Run!
              </h1>
              <p className="text-neutral-400">
                Gerencie sua conta e configure suas preferências
              </p>
            </div>

            {/* Content sections */}
            <div>
              {activeTab === 'profile' && <ProfileSection userEmail={userEmail} />}
              {activeTab === 'notifications' && <NotificationsSection />}
              {activeTab === 'security' && <SecuritySection />}
              {activeTab === 'faq' && <FAQSection />}
              {activeTab === 'support' && <SupportSection />}
              {activeTab === 'rating' && <RatingSection />}
              {activeTab === 'about' && <AboutSection />}
            </div>

            {/* Account Deletion (Always visible at bottom) */}
            {activeTab === 'profile' && (
              <div className="pt-6 border-t border-neutral-800">
                <AccountDeletion userEmail={userEmail} />
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
