'use client'

import { useState } from 'react'
import {
  Eye, XCircle, TrendingUp, TrendingDown, FileText, CheckCircle2,
  FileX, AlertCircle, Calendar, ArrowRight, ShieldCheck, Plus, ChevronRight
} from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts'
import { institutionDocuments, monthlyRegistrations, type IssuedDocument } from '@/lib/mock-data'
import DocumentDrawer from './document-drawer'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const kpis = [
  {
    label: 'Total Registered',
    value: '1,247',
    sub: '↑ 12% this month',
    trend: 'up',
    icon: FileText,
    color: 'text-primary',
    bg: 'bg-primary/10'
  },
  {
    label: 'Verified Today',
    value: '84',
    sub: '↑ 6 since yesterday',
    trend: 'up',
    icon: CheckCircle2,
    color: 'text-accent',
    bg: 'bg-accent/10'
  },
  {
    label: 'Active Documents',
    value: '1,201',
    sub: '96.3% of total',
    trend: 'up',
    icon: ShieldCheck,
    color: 'text-green-600',
    bg: 'bg-green-600/10'
  },
  {
    label: 'Revoked',
    value: '46',
    sub: '↓ 2 this week',
    trend: 'down',
    icon: FileX,
    color: 'text-destructive',
    bg: 'bg-destructive/10'
  },
]

export default function OverviewTab({ onRegister }: { onRegister: () => void }) {
  const [drawerDoc, setDrawerDoc] = useState<IssuedDocument | null>(null)

  return (
    <div className="space-y-10 animate-scale-in">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold">
            <Calendar className="w-4 h-4" />
            <span className="text-xs uppercase tracking-[0.2em]">Dashboard Overview</span>
          </div>
          <h1 className="text-4xl font-black text-foreground tracking-tight">
            Welcome back, <span className="text-primary">Medicaps University</span>
          </h1>
          <p className="text-muted-foreground font-medium">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <Button onClick={onRegister} size="lg" className="rounded-2xl px-8 h-14 font-bold shadow-xl shadow-primary/20 group">
          <Plus className="w-5 h-5 mr-2" />
          Register Document
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-[2rem] p-6 border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-6">
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", kpi.bg)}>
                <kpi.icon className={cn("w-7 h-7", kpi.color)} />
              </div>
              <div className={cn(
                "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1",
                kpi.trend === 'up' ? "bg-green-500/10 text-green-600" : "bg-red-500/10 text-red-600"
              )}>
                {kpi.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {kpi.sub.split(' ')[0]}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-4xl font-black text-foreground tracking-tighter">
                {kpi.value}
              </p>
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{kpi.label}</p>
              <p className="text-xs font-medium text-muted-foreground/60">{kpi.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chart & Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 bg-card rounded-[2.5rem] p-8 border border-border/50 shadow-xl">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-2xl font-black text-foreground">Issuance Velocity</h3>
              <p className="text-sm font-medium text-muted-foreground">Monthly registration trends</p>
            </div>
            <select className="bg-muted/50 border border-border/50 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 ring-primary/20">
              <option>Last 12 Months</option>
              <option>Last 6 Months</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRegistrations}>
                <defs>
                  <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12, fontWeight: 600 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)', 
                    borderRadius: '16px', 
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--shadow-xl)'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="var(--primary)" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorReg)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card rounded-[2.5rem] p-8 border border-border/50 shadow-xl space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-foreground uppercase tracking-wider">Quick Actions</h3>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Register New Batch', icon: Plus, color: 'bg-primary', text: 'text-primary-foreground' },
              { label: 'Export Audit Log', icon: FileText, color: 'bg-accent', text: 'text-accent-foreground' },
              { label: 'System Health', icon: ShieldCheck, color: 'bg-green-600', text: 'text-white' },
            ].map((action, i) => (
              <Button 
                key={i} 
                variant="outline" 
                className="w-full h-16 rounded-2xl justify-between px-6 border-2 group hover:border-primary/50"
              >
                <div className="flex items-center gap-4">
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shadow-lg", action.color, action.text)}>
                    <action.icon className="w-5 h-5" />
                  </div>
                  <span className="font-bold">{action.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1" />
              </Button>
            ))}
          </div>

          <div className="pt-6 border-t border-border/50">
            <div className="bg-muted/30 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-accent" />
                <h4 className="text-sm font-black uppercase tracking-widest">Network Update</h4>
              </div>
              <p className="text-xs font-medium text-muted-foreground leading-relaxed">
                The Polygon Mumbai testnet is being deprecated. We are migrating to Amoy testnet on May 25th.
              </p>
              <Button variant="link" className="p-0 h-auto text-xs font-black uppercase tracking-widest text-primary">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent activity table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-[#EEF2F7] flex items-center justify-between">
          <h2 className="text-base font-bold text-[#1A3A5C]">Recent Activity</h2>
          <span className="text-xs text-[#4A5568]">Showing latest 10 documents</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F5F8FF] border-b border-[#EEF2F7]">
                {['Document ID', 'Owner', 'Type', 'Issued Date', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#4A5568] uppercase tracking-wide whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {institutionDocuments.map((doc, i) => (
                <tr
                  key={doc.id}
                  className={`border-b border-[#EEF2F7] hover:bg-[#F5F8FF] transition-colors ${
                    i % 2 === 0 ? 'bg-white' : 'bg-[#F5F8FF]/50'
                  }`}
                >
                  <td className="px-4 py-3 font-mono text-xs text-[#028090] whitespace-nowrap">
                    {doc.docId}
                  </td>
                  <td className="px-4 py-3 font-medium text-[#1A3A5C] whitespace-nowrap">
                    {doc.ownerName}
                  </td>
                  <td className="px-4 py-3 text-[#4A5568] whitespace-nowrap text-xs">
                    {doc.docType}
                  </td>
                  <td className="px-4 py-3 text-[#4A5568] whitespace-nowrap text-xs">
                    {doc.issuedDate}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={doc.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setDrawerDoc(doc)}
                        className="p-1.5 rounded-lg hover:bg-[#028090]/10 text-[#028090] transition-colors"
                        title="View details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        className="p-1.5 rounded-lg hover:bg-[#CC2200]/10 text-[#CC2200] transition-colors"
                        title="Revoke"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 border-t border-[#EEF2F7] flex items-center justify-between">
          <p className="text-xs text-[#4A5568]">Showing 1–10 of 1,247 documents</p>
          <div className="flex gap-1">
            {[1, 2, 3, '...', 125].map((p, i) => (
              <button
                key={i}
                className={`w-7 h-7 text-xs rounded-lg transition-colors ${
                  p === 1
                    ? 'bg-[#028090] text-white font-semibold'
                    : 'text-[#4A5568] hover:bg-[#F5F8FF]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      <DocumentDrawer doc={drawerDoc} onClose={() => setDrawerDoc(null)} />
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  return status === 'VALID' ? (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#0A7A4B]/10 text-[#0A7A4B] border border-[#0A7A4B]/20">
      <CheckCircle2 className="w-3 h-3" />
      VALID
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#CC2200]/10 text-[#CC2200] border border-[#CC2200]/20">
      <AlertCircle className="w-3 h-3" />
      REVOKED
    </span>
  )
}
