'use client'

import Link from 'next/link'
import { FileText, Search, Share2, Bell, User, Settings, LogOut, ShieldCheck, Wifi, ChevronRight, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

type OwnerTab = 'documents' | 'verify' | 'share' | 'profile' | 'settings'

const navItems: { key: OwnerTab; label: string; icon: typeof FileText; badge?: number }[] = [
  { key: 'documents', label: 'My Documents', icon: FileText },
  { key: 'verify', label: 'Verify a Document', icon: Search },
  { key: 'share', label: 'Share Document', icon: Share2 },
  { key: 'profile', label: 'My Profile', icon: User },
  { key: 'settings', label: 'Settings', icon: Settings },
]

interface OwnerSidebarProps {
  activeTab: OwnerTab
  setActiveTab: (t: OwnerTab) => void
}

export function OwnerSidebar({ activeTab, setActiveTab }: OwnerSidebarProps) {
  return (
    <aside className="hidden lg:flex flex-col w-72 min-h-screen bg-sidebar shrink-0 border-r border-sidebar-border shadow-2xl">
      {/* Logo */}
      <div className="px-8 py-8">
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div 
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="w-10 h-10 bg-sidebar-primary rounded-xl flex items-center justify-center shadow-lg shadow-sidebar-primary/20"
          >
            <ShieldCheck className="w-6 h-6 text-sidebar-primary-foreground" />
          </motion.div>
          <span className="font-bold text-sidebar-foreground text-2xl tracking-tight">
            True<span className="text-sidebar-primary">Stamp</span>
          </span>
        </Link>
      </div>

      {/* Owner info */}
      <div className="px-6 mx-2 py-4 mb-6 bg-sidebar-accent/50 rounded-2xl border border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-sidebar-primary rounded-full flex items-center justify-center shrink-0 shadow-lg border-2 border-sidebar-primary/20">
            <span className="text-sidebar-primary-foreground font-black text-lg">RS</span>
          </div>
          <div className="overflow-hidden">
            <p className="text-sidebar-foreground font-bold text-sm truncate">Riya Sharma</p>
            <p className="font-mono text-[10px] text-sidebar-foreground/40 truncate font-bold tracking-tight">0x7E9A...2D1C</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 space-y-2" aria-label="Owner dashboard navigation">
        <p className="px-4 text-[10px] font-black text-sidebar-foreground/30 uppercase tracking-[0.2em] mb-4">
          Personal Workspace
        </p>
        {navItems.map((item) => {
          const isActive = activeTab === item.key
          return (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-200 relative group",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-xl shadow-sidebar-primary/20"
                  : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
              )}
            >
              <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-sidebar-primary-foreground" : "text-sidebar-foreground/40 group-hover:text-sidebar-foreground")} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge ? (
                <span className="px-2 py-0.5 bg-accent text-accent-foreground text-[10px] font-black rounded-full">
                  {item.badge}
                </span>
              ) : (
                <ChevronRight className={cn("w-4 h-4 transition-transform", isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0")} />
              )}
            </button>
          )
        })}
      </nav>

      {/* Notifications */}
      <div className="px-4 mb-4">
        <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent transition-all group">
          <Bell className="w-5 h-5 shrink-0 text-sidebar-foreground/40 group-hover:text-sidebar-foreground" />
          <span className="flex-1 text-left">Notifications</span>
          <span className="w-5 h-5 bg-accent text-accent-foreground text-[10px] font-black rounded-full flex items-center justify-center">
            2
          </span>
        </button>
      </div>

      {/* Bottom */}
      <div className="p-4 bg-sidebar-accent/30 border-t border-sidebar-border mt-auto">
        <div className="p-4 rounded-2xl bg-sidebar-accent/50 border border-sidebar-border mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] text-sidebar-foreground/40 font-black uppercase tracking-widest">Personal Wallet</span>
            </div>
            <ExternalLink className="w-3 h-3 text-sidebar-foreground/30" />
          </div>
          <p className="font-mono text-xs text-sidebar-foreground font-bold tracking-tight">0x7E9A...2D1C</p>
        </div>
        
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-3 h-12 rounded-2xl text-sidebar-foreground/60 hover:text-destructive hover:bg-destructive/10 font-bold"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </Button>
      </div>
    </aside>
  )
}

