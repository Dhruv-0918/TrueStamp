'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  LayoutDashboard, FileText, List, Users, Bell, Settings, LogOut, ShieldCheck, Menu, X, Wifi
} from 'lucide-react'
import InstSidebar from './inst-sidebar'
import OverviewTab from './overview-tab'
import RegisterTab from './register-tab'
import DocumentsTab from './documents-tab'
import StaffTab from './staff-tab'
import SettingsTab from './settings-tab'

type Tab = 'overview' | 'register' | 'documents' | 'staff' | 'settings'

const mobileNavItems: { key: Tab; icon: typeof LayoutDashboard; label: string }[] = [
  { key: 'overview', icon: LayoutDashboard, label: 'Overview' },
  { key: 'register', icon: FileText, label: 'Register' },
  { key: 'documents', icon: List, label: 'Documents' },
  { key: 'staff', icon: Users, label: 'Staff' },
  { key: 'settings', icon: Settings, label: 'Settings' },
]

export default function InstitutionDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('overview')

  return (
    <div className="flex min-h-screen bg-[#F5F8FF]">
      {/* Sidebar */}
      <InstSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar (mobile) */}
        <header className="lg:hidden bg-white border-b border-[#C8D4E3] px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#028090] rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[#1A3A5C]">
              True<span className="text-[#028090]">Stamp</span>
            </span>
          </Link>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-1 bg-[#028090]/10 text-[#028090] font-bold rounded-full">
              Medicaps University
            </span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {activeTab === 'overview' && <OverviewTab onRegister={() => setActiveTab('register')} />}
          {activeTab === 'register' && <RegisterTab />}
          {activeTab === 'documents' && <DocumentsTab />}
          {activeTab === 'staff' && <StaffTab />}
          {activeTab === 'settings' && <SettingsTab />}
        </main>
      </div>

      {/* Mobile bottom tab bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#C8D4E3] z-30 safe-area-bottom" aria-label="Mobile navigation">
        <div className="flex">
          {mobileNavItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-semibold transition-colors ${
                activeTab === item.key ? 'text-[#028090]' : 'text-[#4A5568]'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.key ? 'text-[#028090]' : 'text-[#4A5568]'}`} />
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
