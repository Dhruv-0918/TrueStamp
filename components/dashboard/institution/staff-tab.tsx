'use client'

import { useState } from 'react'
import { Trash2, Plus, X, Shield, Eye, Edit2 } from 'lucide-react'

const roleColors: Record<string, { bg: string; text: string }> = {
  Admin: { bg: '#1A3A5C', text: '#FFFFFF' },
  Issuer: { bg: '#028090', text: '#FFFFFF' },
  Viewer: { bg: '#EEF2F7', text: '#4A5568' },
}

const initialStaff = [
  { id: '1', name: 'Dr. Priya Patel', role: 'Admin', wallet: '0x1A3B...5C2F', added: '01 Jan 2025' },
  { id: '2', name: 'Arjun Sharma', role: 'Issuer', wallet: '0x7E9A...2D1C', added: '15 Feb 2025' },
  { id: '3', name: 'Sneha Kumar', role: 'Issuer', wallet: '0x4F8A...6C2E', added: '20 Mar 2025' },
  { id: '4', name: 'Rohan Gupta', role: 'Viewer', wallet: '0x2W4X...6Y8Z', added: '05 Apr 2025' },
]

export default function StaffTab() {
  const [staff, setStaff] = useState(initialStaff)
  const [showModal, setShowModal] = useState(false)
  const [newStaff, setNewStaff] = useState({ name: '', wallet: '', role: 'Issuer' })

  const addStaff = () => {
    if (!newStaff.name || !newStaff.wallet) return
    setStaff((prev) => [
      ...prev,
      { id: String(Date.now()), name: newStaff.name, wallet: newStaff.wallet, role: newStaff.role, added: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) },
    ])
    setNewStaff({ name: '', wallet: '', role: 'Issuer' })
    setShowModal(false)
  }

  const removeStaff = (id: string) => setStaff((prev) => prev.filter((s) => s.id !== id))

  return (
    <div className="space-y-6 page-enter">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1A3A5C]">Manage Staff Roles</h1>
          <p className="text-sm text-[#4A5568] mt-0.5">Control who can register, issue, and view documents.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#028090] rounded-xl hover:bg-[#1A3A5C] transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Staff Member
        </button>
      </div>

      {/* Role legend */}
      <div className="flex flex-wrap gap-3">
        {Object.entries(roleColors).map(([role, colors]) => (
          <div key={role} className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-xl border border-[#C8D4E3] shadow-sm">
            <span
              className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold"
              style={{ backgroundColor: colors.bg, color: colors.text }}
            >
              {role === 'Admin' ? 'A' : role === 'Issuer' ? 'I' : 'V'}
            </span>
            <span className="text-xs font-semibold text-[#1A3A5C]">{role}</span>
            <span className="text-xs text-[#4A5568]">
              {role === 'Admin' ? 'Full access' : role === 'Issuer' ? 'Can register documents' : 'Read only'}
            </span>
          </div>
        ))}
      </div>

      {/* Staff table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F5F8FF] border-b border-[#EEF2F7]">
                {['Name', 'Role', 'Wallet Address', 'Added Date', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-[#4A5568] uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staff.map((s, i) => (
                <tr key={s.id} className={`border-b border-[#EEF2F7] hover:bg-[#F5F8FF] transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-[#F5F8FF]/40'}`}>
                  <td className="px-5 py-3.5 font-medium text-[#1A3A5C]">{s.name}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-bold"
                      style={{ backgroundColor: roleColors[s.role].bg + '20', color: roleColors[s.role].bg }}
                    >
                      {s.role}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-[#4A5568]">{s.wallet}</td>
                  <td className="px-5 py-3.5 text-xs text-[#4A5568]">{s.added}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-[#028090]/10 text-[#028090] transition-colors" title="View">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-[#1A3A5C]/10 text-[#1A3A5C] transition-colors" title="Edit">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => removeStaff(s.id)} className="p-1.5 rounded-lg hover:bg-[#CC2200]/10 text-[#CC2200] transition-colors" title="Remove">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add staff modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#C8D4E3]">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#028090]" />
                <h2 className="font-bold text-[#1A3A5C]">Add Staff Member</h2>
              </div>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-lg hover:bg-[#F5F8FF]">
                <X className="w-4 h-4 text-[#4A5568]" />
              </button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Full Name</label>
                <input type="text" placeholder="Dr. Jane Smith" value={newStaff.name} onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })} className="w-full border border-[#C8D4E3] rounded-xl px-3 py-2.5 text-sm bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] outline-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Wallet Address</label>
                <input type="text" placeholder="0x..." value={newStaff.wallet} onChange={(e) => setNewStaff({ ...newStaff, wallet: e.target.value })} className="w-full border border-[#C8D4E3] rounded-xl px-3 py-2.5 text-sm bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] outline-none font-mono" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Role</label>
                <select value={newStaff.role} onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })} className="w-full border border-[#C8D4E3] rounded-xl px-3 py-2.5 text-sm bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] outline-none">
                  <option>Admin</option>
                  <option>Issuer</option>
                  <option>Viewer</option>
                </select>
              </div>
            </div>
            <div className="px-6 pb-6 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 text-sm font-semibold text-[#4A5568] border border-[#C8D4E3] rounded-xl hover:bg-[#F5F8FF] transition-all">Cancel</button>
              <button onClick={addStaff} className="flex-1 px-4 py-3 text-sm font-semibold text-white bg-[#028090] rounded-xl hover:bg-[#1A3A5C] transition-all">Add Member</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
