'use client'

import { User, Settings, Lock, HelpCircle, MessageSquare, Star, Info, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'

interface SidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
  onLogout: () => void
}

export function Sidebar({ activeTab, onTabChange, onLogout }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { id: 'profile', label: 'Minha Conta', icon: User },
    { id: 'notifications', label: 'Notificações', icon: Settings },
    { id: 'security', label: 'Segurança', icon: Lock },
    { id: 'faq', label: 'Perguntas Frequentes', icon: HelpCircle },
    { id: 'support', label: 'Fale Conosco', icon: MessageSquare },
    { id: 'rating', label: 'Avaliar', icon: Star },
    { id: 'about', label: 'Sobre', icon: Info },
  ]

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-neutral-900 border border-neutral-700 rounded p-2 text-accent-lime hover:bg-neutral-800"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-neutral-950 border-r border-neutral-800 p-6 space-y-8 transform transition-transform duration-300 lg:transform-none z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="pt-4">
          <h2 className="text-2xl font-bold">
            <span className="text-white">VENTURE</span>
            <span className="text-accent-lime">GEO</span>
          </h2>
          <p className="text-accent-blue text-xs font-medium mt-1">Territory Run</p>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id)
                  setIsOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === item.id
                    ? 'bg-accent-lime text-primary font-semibold'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Logout */}
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-900/20 transition-all border border-red-900/50"
        >
          <LogOut className="h-5 w-5" />
          <span>Sair</span>
        </button>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
