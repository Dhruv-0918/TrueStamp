'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  LayoutDashboard, FileText, List, Users, Bell, Settings, LogOut, ShieldCheck, Menu, X, Wifi, Search, User
} from 'lucide-react'
import InstSidebar from './inst-sidebar'
import OverviewTab from './overview-tab'
import RegisterTab from './register-tab'
import DocumentsTab from './documents-tab'
import StaffTab from './staff-tab'
import SettingsTab from './settings-tab'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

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
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <InstSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-20 bg-background/80 backdrop-blur-md border-b border-border/50 px-6 sm:px-10 flex items-center justify-between shrink-0 z-20">
          <div className="flex items-center gap-4 lg:hidden">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-primary-foreground" />
              </div>
            </Link>
          </div>

          <div className="hidden sm:flex items-center bg-muted/50 rounded-2xl px-4 py-2 border border-border/50 w-full max-w-md group focus-within:bg-background focus-within:border-primary/50 transition-all">
            <Search className="w-4 h-4 text-muted-foreground group-focus-within:text-primary" />
            <input 
              type="text" 
              placeholder="Search documents, staff, or settings..." 
              className="bg-transparent border-none outline-none text-sm px-3 w-full text-foreground placeholder:text-muted-foreground/60"
            />
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon-sm" className="rounded-xl relative">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background" />
            </Button>
            <div className="h-8 w-px bg-border/50 mx-2 hidden sm:block" />
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-foreground leading-none">Admin User</p>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Super Admin</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <User className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-10 pb-32 lg:pb-10 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto"
            >
              {activeTab === 'overview' && <OverviewTab onRegister={() => setActiveTab('register')} />}
              {activeTab === 'register' && <RegisterTab />}
              {activeTab === 'documents' && <DocumentsTab />}
              {activeTab === 'staff' && <StaffTab />}
              {activeTab === 'settings' && <SettingsTab />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile bottom tab bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-xl border-t border-border/50 z-30 safe-area-bottom shadow-[0_-10px_40px_rgba(0,0,0,0.1)]" aria-label="Mobile navigation">
        <div className="flex items-center justify-around px-2 py-3">
          {mobileNavItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={cn(
                "flex flex-col items-center gap-1.5 px-4 py-2 rounded-2xl transition-all duration-200",
                activeTab === item.key ? "text-primary bg-primary/5 scale-110" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-5 h-5", activeTab === item.key ? "stroke-[3px]" : "stroke-[2px]")} />
              <span className="text-[10px] font-black uppercase tracking-widest leading-none">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}

