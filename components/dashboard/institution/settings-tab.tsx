'use client'

import { useState } from 'react'
import { Copy, Eye, EyeOff } from 'lucide-react'
import { useToast } from '@/components/toast-provider'

export default function SettingsTab() {
  const { showToast } = useToast()
  const [showApiKey, setShowApiKey] = useState(false)
  const [notifications, setNotifications] = useState({
    onVerification: true,
    onRegistration: true,
    onRevocation: false,
  })

  const copyApiKey = () => {
    navigator.clipboard.writeText('ts_live_4b7c9d2e1f0a8b5c3d6e7f2a1b0c9d8e')
    showToast('API key copied to clipboard', 'success')
  }

  return (
    <div className="space-y-6 page-enter max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[#1A3A5C]">Settings</h1>
        <p className="text-sm text-[#4A5568] mt-0.5">Manage your institution profile and preferences.</p>
      </div>

      {/* Profile */}
      <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
        <h2 className="text-base font-bold text-[#1A3A5C] border-b border-[#EEF2F7] pb-3">
          Institution Profile
        </h2>
        {[
          { label: 'Institution Name', value: 'Medicaps University', type: 'text' },
          { label: 'Website', value: 'https://medicaps.ac.in', type: 'url' },
          { label: 'Registration Number', value: 'UGC-2005-MU-001', type: 'text' },
        ].map((field) => (
          <div key={field.label}>
            <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">{field.label}</label>
            <input
              type={field.type}
              defaultValue={field.value}
              className="w-full border border-[#C8D4E3] rounded-xl px-3 py-2.5 text-sm bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] focus:border-transparent outline-none"
            />
          </div>
        ))}
        <div>
          <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Institution Logo</label>
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-[#028090] rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">MU</span>
            </div>
            <button className="px-4 py-2 text-xs font-semibold text-[#028090] border border-[#028090] rounded-xl hover:bg-[#028090] hover:text-white transition-all">
              Upload Logo
            </button>
          </div>
        </div>
        <button className="px-6 py-2.5 text-sm font-semibold text-white bg-[#028090] rounded-xl hover:bg-[#1A3A5C] transition-all">
          Save Profile
        </button>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
        <h2 className="text-base font-bold text-[#1A3A5C] border-b border-[#EEF2F7] pb-3">
          Notification Preferences
        </h2>
        {[
          { key: 'onVerification', label: 'Email on document verification', desc: 'Get notified when someone verifies one of your documents' },
          { key: 'onRegistration', label: 'Email on new registration', desc: 'Confirmation when a document is registered on the blockchain' },
          { key: 'onRevocation', label: 'Email on revocation', desc: 'Alert when a document is revoked by staff' },
        ].map((item) => (
          <div key={item.key} className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#1A3A5C]">{item.label}</p>
              <p className="text-xs text-[#4A5568] mt-0.5">{item.desc}</p>
            </div>
            <button
              onClick={() => setNotifications((prev) => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
              className={`relative shrink-0 w-11 h-6 rounded-full transition-colors duration-200 ${
                notifications[item.key as keyof typeof notifications] ? 'bg-[#028090]' : 'bg-[#C8D4E3]'
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                  notifications[item.key as keyof typeof notifications] ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      {/* Connected wallet */}
      <div className="bg-white rounded-2xl shadow-lg p-6 space-y-3">
        <h2 className="text-base font-bold text-[#1A3A5C] border-b border-[#EEF2F7] pb-3">
          Connected Wallet
        </h2>
        <div className="flex items-center justify-between bg-[#F5F8FF] rounded-xl px-4 py-3 border border-[#C8D4E3]">
          <div>
            <p className="font-mono text-sm text-[#1A3A5C]">0x1A3B4C5D6E7F8A9B0C1D2E3F4A5B6C7D8E9F0A1B</p>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0A7A4B]" />
              <p className="text-xs text-[#0A7A4B] font-medium">Connected — Polygon Mumbai</p>
            </div>
          </div>
          <button className="px-3 py-1.5 text-xs font-semibold text-[#CC2200] border border-[#CC2200] rounded-lg hover:bg-[#CC2200] hover:text-white transition-all">
            Disconnect
          </button>
        </div>
      </div>

      {/* API access */}
      <div className="bg-white rounded-2xl shadow-lg p-6 space-y-3">
        <h2 className="text-base font-bold text-[#1A3A5C] border-b border-[#EEF2F7] pb-3">
          API Access
        </h2>
        <p className="text-sm text-[#4A5568]">Use this key to integrate TrueStamp with your existing systems.</p>
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-[#F5F8FF] rounded-xl border border-[#C8D4E3] px-4 py-2.5">
            <p className="font-mono text-xs text-[#1A3A5C]">
              {showApiKey ? 'ts_live_4b7c9d2e1f0a8b5c3d6e7f2a1b0c9d8e' : 'ts_live_••••••••••••••••••••••••••••••••'}
            </p>
          </div>
          <button
            onClick={() => setShowApiKey((v) => !v)}
            className="p-2.5 rounded-xl border border-[#C8D4E3] hover:bg-[#F5F8FF] transition-colors"
            title={showApiKey ? 'Hide' : 'Show'}
          >
            {showApiKey ? <EyeOff className="w-4 h-4 text-[#4A5568]" /> : <Eye className="w-4 h-4 text-[#4A5568]" />}
          </button>
          <button
            onClick={copyApiKey}
            className="p-2.5 rounded-xl border border-[#C8D4E3] hover:bg-[#F5F8FF] transition-colors"
            title="Copy"
          >
            <Copy className="w-4 h-4 text-[#4A5568]" />
          </button>
        </div>
        <p className="text-xs text-[#4A5568]">
          Keep this key confidential. Rotate it immediately if it is compromised.
        </p>
      </div>
    </div>
  )
}
