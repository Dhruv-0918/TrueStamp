'use client'

import { useState } from 'react'
import {
  Eye, XCircle, TrendingUp, TrendingDown, FileText, CheckCircle2,
  FileX, AlertCircle
} from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { institutionDocuments, monthlyRegistrations, type IssuedDocument } from '@/lib/mock-data'
import DocumentDrawer from './document-drawer'

const kpis = [
  {
    label: 'Total Registered',
    value: '1,247',
    sub: '↑12% this month',
    trend: 'up',
    icon: FileText,
    color: '#028090',
  },
  {
    label: 'Verified Today',
    value: '84',
    sub: '↑ 6 since yesterday',
    trend: 'up',
    icon: CheckCircle2,
    color: '#0A7A4B',
  },
  {
    label: 'Active Documents',
    value: '1,201',
    sub: '96.3% of total',
    trend: 'up',
    icon: FileText,
    color: '#1A3A5C',
  },
  {
    label: 'Revoked',
    value: '46',
    sub: '↓ 2 this week',
    trend: 'down',
    icon: FileX,
    color: '#CC2200',
  },
]

export default function OverviewTab({ onRegister }: { onRegister: () => void }) {
  const [drawerDoc, setDrawerDoc] = useState<IssuedDocument | null>(null)

  return (
    <div className="space-y-6 page-enter">
      {/* Greeting bar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1A3A5C]">
            Good morning, Medicaps University
          </h1>
          <p className="text-sm text-[#4A5568] mt-0.5">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <span className="px-3 py-1.5 bg-[#028090]/10 text-[#028090] text-xs font-bold rounded-full border border-[#028090]/20">
          Mumbai Testnet
        </span>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: kpi.color + '15' }}
              >
                <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
              </div>
              {kpi.trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-[#0A7A4B]" />
              ) : (
                <TrendingDown className="w-4 h-4 text-[#CC2200]" />
              )}
            </div>
            <p className="text-3xl font-bold" style={{ color: kpi.color }}>
              {kpi.value}
            </p>
            <p className="text-xs font-semibold text-[#1A3A5C] mt-1">{kpi.label}</p>
            <p className="text-[11px] text-[#4A5568] mt-0.5">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Activity chart + quick register */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-base font-bold text-[#1A3A5C] mb-5">Documents Registered per Month</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyRegistrations} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#4A5568' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#4A5568' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #C8D4E3', fontSize: 12 }}
                labelStyle={{ color: '#1A3A5C', fontWeight: 700 }}
              />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#028090"
                strokeWidth={2.5}
                dot={{ fill: '#028090', r: 4 }}
                activeDot={{ r: 6, fill: '#1A3A5C' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Quick register */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-4">
          <h2 className="text-base font-bold text-[#1A3A5C]">Quick Register</h2>
          <div className="flex-1 flex flex-col items-center justify-center gap-3 bg-[#F5F8FF] rounded-xl border-2 border-dashed border-[#C8D4E3] p-5 text-center">
            <div className="w-10 h-10 bg-[#028090]/10 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#028090]" />
            </div>
            <p className="text-xs text-[#4A5568]">Register a document on the blockchain quickly</p>
          </div>
          <button
            onClick={onRegister}
            className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#028090] rounded-xl hover:bg-[#1A3A5C] transition-all"
          >
            Register Now
          </button>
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
