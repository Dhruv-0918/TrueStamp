'use client'

import { useState } from 'react'
import { Search, Eye, RefreshCw, XCircle, CheckCircle2, AlertCircle, Filter } from 'lucide-react'
import { institutionDocuments, type IssuedDocument } from '@/lib/mock-data'
import DocumentDrawer from './document-drawer'

export default function DocumentsTab() {
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'VALID' | 'REVOKED'>('ALL')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [drawerDoc, setDrawerDoc] = useState<IssuedDocument | null>(null)

  const filtered = institutionDocuments.filter((doc) => {
    const matchSearch =
      doc.ownerName.toLowerCase().includes(search.toLowerCase()) ||
      doc.docId.toLowerCase().includes(search.toLowerCase()) ||
      doc.docType.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'ALL' || doc.status === filterStatus
    return matchSearch && matchStatus
  })

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  const toggleAll = () => {
    if (selectedIds.size === filtered.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(filtered.map((d) => d.id)))
    }
  }

  return (
    <div className="space-y-4 page-enter">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1A3A5C]">Issued Documents</h1>
          <p className="text-sm text-[#4A5568] mt-0.5">Manage all documents registered by your institution.</p>
        </div>
        {selectedIds.size > 0 && (
          <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#CC2200] rounded-xl hover:bg-red-800 transition-all">
            <XCircle className="w-4 h-4" />
            Revoke Selected ({selectedIds.size})
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A5568]" />
          <input
            type="text"
            placeholder="Search by name, ID, or type…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-[#C8D4E3] rounded-xl bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#4A5568]" />
          {(['ALL', 'VALID', 'REVOKED'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-2 text-xs font-semibold rounded-xl transition-all ${
                filterStatus === s
                  ? 'bg-[#028090] text-white'
                  : 'bg-[#F5F8FF] text-[#4A5568] border border-[#C8D4E3] hover:bg-[#EEF2F7]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F5F8FF] border-b border-[#EEF2F7]">
                <th className="px-4 py-3 w-10">
                  <input
                    type="checkbox"
                    checked={selectedIds.size === filtered.length && filtered.length > 0}
                    onChange={toggleAll}
                    className="rounded"
                  />
                </th>
                {['#', 'Document ID', 'Owner', 'Type', 'Issued', 'Expires', 'Status', 'Hash', 'Actions'].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-semibold text-[#4A5568] uppercase tracking-wide whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-16 text-center">
                    <EmptyState />
                  </td>
                </tr>
              ) : (
                filtered.map((doc, i) => (
                  <tr
                    key={doc.id}
                    className={`border-b border-[#EEF2F7] hover:bg-[#F5F8FF] transition-colors ${
                      i % 2 === 0 ? 'bg-white' : 'bg-[#F5F8FF]/40'
                    }`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.has(doc.id)}
                        onChange={() => toggleSelect(doc.id)}
                        className="rounded"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs text-[#4A5568]">{i + 1}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[#028090] whitespace-nowrap">{doc.docId}</td>
                    <td className="px-4 py-3 font-medium text-[#1A3A5C] whitespace-nowrap">{doc.ownerName}</td>
                    <td className="px-4 py-3 text-[#4A5568] text-xs whitespace-nowrap">{doc.docType}</td>
                    <td className="px-4 py-3 text-[#4A5568] text-xs whitespace-nowrap">{doc.issuedDate}</td>
                    <td className="px-4 py-3 text-[#4A5568] text-xs whitespace-nowrap">
                      {doc.expiresDate ?? '—'}
                    </td>
                    <td className="px-4 py-3">
                      {doc.status === 'VALID' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0A7A4B]/10 text-[#0A7A4B] border border-[#0A7A4B]/20">
                          <CheckCircle2 className="w-3 h-3" /> VALID
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#CC2200]/10 text-[#CC2200] border border-[#CC2200]/20">
                          <AlertCircle className="w-3 h-3" /> REVOKED
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-[10px] text-[#4A5568] whitespace-nowrap">
                      {doc.hash.slice(0, 12)}…
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setDrawerDoc(doc)}
                          className="p-1.5 rounded-lg hover:bg-[#028090]/10 text-[#028090] transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          className="p-1.5 rounded-lg hover:bg-[#1A3A5C]/10 text-[#1A3A5C] transition-colors"
                          title="Transfer"
                        >
                          <RefreshCw className="w-4 h-4" />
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
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 border-t border-[#EEF2F7] flex items-center justify-between text-xs text-[#4A5568]">
          <p>Showing {filtered.length} of 1,247 documents</p>
        </div>
      </div>

      <DocumentDrawer doc={drawerDoc} onClose={() => setDrawerDoc(null)} />
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 py-4">
      <div className="w-16 h-16 bg-[#F5F8FF] rounded-2xl border-2 border-dashed border-[#C8D4E3] flex items-center justify-center">
        <div className="w-8 h-10 bg-[#C8D4E3] rounded-sm" />
      </div>
      <p className="font-semibold text-[#1A3A5C]">No documents found</p>
      <p className="text-xs text-[#4A5568]">Try adjusting your search or filter criteria.</p>
    </div>
  )
}
