'use client'

import Link from 'next/link'
import {
  LayoutDashboard, FileText, List, Users, Bell, Settings, LogOut,
  ShieldCheck, Wifi,
} from 'lucide-react'

type Tab = 'overview' | 'register' | 'documents' | 'staff' | 'settings'

interface InstSidebarProps {
  activeTab: Tab
  setActiveTab: (t: Tab) => void
}

const navItems: { key: Tab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'register', label: 'Register Document', icon: FileText },
  { key: 'documents', label: 'My Issued Documents', icon: List },
  { key: 'staff', label: 'Manage Staff Roles', icon: Users },
  { key: 'settings', label: 'Settings', icon: Settings },
]

export default function InstSidebar({ activeTab, setActiveTab }: InstSidebarProps) {
  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-[#1A3A5C] shrink-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#028090] rounded-lg flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-white text-lg">
            True<span className="text-[#028090]">Stamp</span>
          </span>
        </Link>
      </div>

      {/* Institution info */}
      <div className="px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#028090] rounded-xl flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-sm">MU</span>
          </div>
          <div className="overflow-hidden">
            <p className="text-white font-semibold text-sm truncate">Medicaps University</p>
            <span className="inline-block bg-[#028090] text-white text-[10px] font-bold px-2 py-0.5 rounded-full mt-0.5">
              Verified Issuer
            </span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Institution dashboard navigation">
        {navItems.map((item) => {
          const isActive = activeTab === item.key
          return (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 text-left ${
                isActive
                  ? 'bg-[#028090] text-white shadow-md'
                  : 'text-white/70 hover:text-white hover:bg-white/8'
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className="w-5 h-5 bg-[#CC2200] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Notifications */}
      <div className="px-3 pb-2">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/8 transition-all">
          <Bell className="w-4 h-4 shrink-0" />
          <span className="flex-1">Notifications</span>
          <span className="w-5 h-5 bg-[#CC2200] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            3
          </span>
        </button>
      </div>

      {/* Bottom — wallet + logout */}
      <div className="px-3 pb-5 space-y-1 border-t border-white/10 pt-3">
        <div className="px-3 py-3 rounded-xl bg-white/5">
          <div className="flex items-center gap-2 mb-1">
            <Wifi className="w-3 h-3 text-[#0A7A4B]" />
            <span className="text-[10px] text-white/50 font-medium">CONNECTED WALLET</span>
          </div>
          <p className="font-mono text-xs text-white/80">0x1A3B...5C2F</p>
          <div className="flex items-center gap-1 mt-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[#0A7A4B]" />
            <p className="text-[10px] text-[#0A7A4B] font-medium">Connected to Polygon</p>
          </div>
        </div>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:text-white hover:bg-white/8 transition-all">
          <LogOut className="w-4 h-4 shrink-0" />
          Logout
        </button>
      </div>
    </aside>
  )
}
