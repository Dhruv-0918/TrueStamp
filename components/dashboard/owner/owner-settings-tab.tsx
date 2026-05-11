"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { 
  User, 
  Bell, 
  Shield, 
  Wallet,
  Mail,
  Smartphone,
  Globe,
  Key,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Lock,
  Settings
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function OwnerSettingsTab() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    newDocument: true,
    expiryWarning: true
  })

  return (
    <div className="space-y-10 animate-scale-in max-w-4xl mx-auto">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-primary font-bold">
          <Settings className="w-4 h-4" />
          <span className="text-xs uppercase tracking-[0.2em]">Account Preferences</span>
        </div>
        <h1 className="text-4xl font-black text-foreground tracking-tight">
          System <span className="text-primary">Settings</span>
        </h1>
        <p className="text-muted-foreground font-medium">
          Manage your identity, notifications, and blockchain connectivity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Navigation - Left Side */}
        <div className="md:col-span-1 space-y-2">
          {[
            { label: 'General', icon: User, active: true },
            { label: 'Security', icon: Shield, active: false },
            { label: 'Notifications', icon: Bell, active: false },
            { label: 'Blockchain', icon: Globe, active: false },
          ].map((item) => (
            <button key={item.label} className={cn(
              "w-full flex items-center justify-between px-6 py-4 rounded-2xl font-bold transition-all",
              item.active 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                : "text-muted-foreground hover:bg-muted/50"
            )}>
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                {item.label}
              </div>
              {item.active && <ChevronRight className="w-4 h-4" />}
            </button>
          ))}
        </div>

        {/* Content - Right Side */}
        <div className="md:col-span-2 space-y-8">
          {/* Profile Section */}
          <Card className="bg-card border-border/50 rounded-[2rem] shadow-xl overflow-hidden">
            <CardHeader className="p-8 pb-0">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <User className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-black">Personal Identity</CardTitle>
                  <CardDescription className="font-medium">Update your public profile information</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="firstName" className="text-xs font-black uppercase tracking-widest text-muted-foreground">First Name</Label>
                  <Input id="firstName" defaultValue="Riya" className="h-12 rounded-xl bg-muted/30 border-border/50 font-bold" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="lastName" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Last Name</Label>
                  <Input id="lastName" defaultValue="Sharma" className="h-12 rounded-xl bg-muted/30 border-border/50 font-bold" />
                </div>
              </div>
              <div className="space-y-3">
                <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Verified Email</Label>
                <div className="relative group">
                  <Input id="email" defaultValue="riya.sharma@example.com" className="h-12 rounded-xl bg-muted/30 border-border/50 font-bold pr-28" />
                  <Badge className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-500/10 text-green-600 border-green-500/20 rounded-lg px-3 py-1 font-black text-[10px] uppercase tracking-widest">
                    Verified
                  </Badge>
                </div>
              </div>
              <Button className="h-12 rounded-xl px-8 font-bold shadow-lg shadow-primary/20">
                Update Profile
              </Button>
            </CardContent>
          </Card>

          {/* Wallet Section */}
          <Card className="bg-card border-border/50 rounded-[2rem] shadow-xl overflow-hidden">
            <CardHeader className="p-8 pb-0">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Wallet className="h-7 w-7 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-black">Blockchain Identity</CardTitle>
                  <CardDescription className="font-medium">Manage your connected wallets</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="p-6 rounded-[1.5rem] bg-muted/30 border border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg border-2 border-background">
                    <Key className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <p className="font-mono text-sm font-black text-foreground">0x7E9A...2D1C</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Polygon Mainnet Connected</p>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="h-10 rounded-xl font-bold border-2">
                  Change Wallet
                </Button>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground/60 bg-muted/20 p-4 rounded-xl">
                <ShieldCheck className="w-4 h-4" />
                Your private keys are never stored on our servers.
              </div>
            </CardContent>
          </Card>

          {/* Privacy Section */}
          <Card className="bg-card border-border/50 rounded-[2rem] shadow-xl overflow-hidden">
            <CardHeader className="p-8 pb-0">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center">
                  <Lock className="h-7 w-7 text-destructive" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-black">Privacy & Security</CardTitle>
                  <CardDescription className="font-medium">Control your data visibility</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-4">
                {[
                  { label: 'Public Profile Visibility', desc: 'Allow others to view your verified documents via public URL.' },
                  { label: 'Email Notifications', desc: 'Receive alerts for new documents and expiry warnings.' },
                  { label: 'Two-Factor Authentication', desc: 'Add an extra layer of security to your account.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between gap-6 p-4 hover:bg-muted/30 rounded-2xl transition-colors">
                    <div className="space-y-1">
                      <p className="font-bold text-foreground leading-none">{item.label}</p>
                      <p className="text-xs text-muted-foreground font-medium">{item.desc}</p>
                    </div>
                    <Switch defaultChecked={i < 2} className="data-[state=checked]:bg-primary" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
