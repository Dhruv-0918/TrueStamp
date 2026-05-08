'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, Loader2 } from 'lucide-react'
import { computeSHA256, simulateRegistration } from '@/lib/mock-data'
import WalletModal from '@/components/wallet-modal'
import { useToast } from '@/components/toast-provider'

const docTypes = [
  'Degree Certificate', 'Marksheet', 'Medical License', 'Court Order',
  'Property Deed', 'Employment Letter', 'Government ID', 'Other',
]

export default function RegisterTab() {
  const { showToast } = useToast()
  const [file, setFile] = useState<File | null>(null)
  const [hash, setHash] = useState('')
  const [hashPreview, setHashPreview] = useState('')
  const [hashing, setHashing] = useState(false)
  const [walletOpen, setWalletOpen] = useState(false)
  const [registered, setRegistered] = useState<{ docId: string; txHash: string } | null>(null)

  const [form, setForm] = useState({
    ownerWallet: '', ownerName: '', docType: '', department: '',
    issueDate: '', expiryDate: '', notes: '',
  })

  const revealHash = (h: string) => {
    let i = 0
    const timer = setInterval(() => {
      setHashPreview(h.slice(0, i))
      i += 3
      if (i > h.length) { setHashPreview(h); clearInterval(timer) }
    }, 18)
  }

  const onDrop = useCallback(async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setFile(f)
    setHashing(true)
    setHash('')
    setHashPreview('')
    const h = await computeSHA256(f)
    setHash(h)
    revealHash(h)
    setHashing(false)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, multiple: false })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || !hash) return
    setWalletOpen(true)
  }

  const handleConfirm = async () => {
    const result = await simulateRegistration({
      hash,
      owner: form.ownerName,
      ownerWallet: form.ownerWallet,
      docType: form.docType || 'Document',
      department: form.department,
      notes: form.notes,
    })
    setRegistered({ docId: result.docId, txHash: result.txHash })
    showToast(`Document registered successfully! ID: ${result.docId}`, 'success')
  }

  if (registered) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-6 page-enter">
        <div className="w-20 h-20 bg-[#0A7A4B]/10 rounded-full flex items-center justify-center">
          <div className="w-12 h-12 bg-[#0A7A4B] rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1A3A5C]">Document Registered!</h2>
          <p className="text-[#4A5568] mt-1">Successfully recorded on the Polygon blockchain.</p>
        </div>
        <div className="bg-[#F5F8FF] rounded-2xl px-8 py-5 text-center space-y-2 border border-[#C8D4E3]">
          <p className="text-sm text-[#4A5568]">Document ID</p>
          <p className="text-xl font-bold text-[#028090] font-mono">{registered.docId}</p>
          <p className="text-[10px] font-mono text-[#4A5568] break-all">{registered.txHash}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => { setRegistered(null); setFile(null); setHash(''); setHashPreview('') }}
            className="px-6 py-3 text-sm font-semibold text-[#028090] border border-[#028090] rounded-xl hover:bg-[#028090] hover:text-white transition-all"
          >
            Register Another
          </button>
          <button className="px-6 py-3 text-sm font-semibold text-white bg-[#1A3A5C] rounded-xl hover:bg-[#028090] transition-all">
            View in My Documents
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-enter">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#1A3A5C]">Register Document</h1>
        <p className="text-sm text-[#4A5568] mt-1">
          Permanently record a document hash on the Polygon blockchain.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left — Document Upload */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-base font-bold text-[#1A3A5C] mb-4">Document Upload</h2>

            {/* Drop zone */}
            <div
              {...getRootProps()}
              className={`min-h-[180px] rounded-xl border-2 border-dashed flex flex-col items-center justify-center p-6 cursor-pointer transition-all ${
                isDragActive
                  ? 'border-[#028090] bg-[#028090]/5'
                  : file
                  ? 'border-[#0A7A4B] bg-[#0A7A4B]/5'
                  : 'border-[#C8D4E3] bg-[#F5F8FF] hover:border-[#028090]'
              }`}
            >
              <input {...getInputProps()} />
              {hashing ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="w-8 h-8 text-[#028090] animate-spin" />
                  <p className="text-sm text-[#4A5568]">Computing hash…</p>
                </div>
              ) : file ? (
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-12 h-12 bg-[#0A7A4B]/10 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-[#0A7A4B]" />
                  </div>
                  <p className="font-semibold text-[#1A3A5C] text-sm">{file.name}</p>
                  <p className="text-xs text-[#4A5568]">{(file.size / 1024).toFixed(1)} KB</p>
                  <p className="text-xs text-[#028090]">Click to change file</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-center">
                  <Upload className="w-8 h-8 text-[#028090]" />
                  <p className="font-semibold text-[#1A3A5C] text-sm">
                    {isDragActive ? 'Release to upload' : 'Drag & drop or click to browse'}
                  </p>
                  <p className="text-xs text-[#4A5568]">Any file type supported</p>
                </div>
              )}
            </div>

            {/* Hash display */}
            {(hashPreview || hashing) && (
              <div className="mt-4 bg-[#1A3A5C] rounded-xl px-4 py-3">
                <p className="text-[10px] text-[#028090] font-semibold mb-1 uppercase tracking-wide">SHA-256</p>
                <p className="font-mono text-[10px] text-white/80 break-all leading-relaxed">
                  {hashPreview || '...computing...'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right — Metadata */}
        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
          <h2 className="text-base font-bold text-[#1A3A5C]">Document Metadata</h2>

          <div>
            <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">
              Owner Wallet Address
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="0x..."
                value={form.ownerWallet}
                onChange={(e) => setForm({ ...form, ownerWallet: e.target.value })}
                className="flex-1 border border-[#C8D4E3] rounded-xl px-3 py-2.5 text-sm bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] focus:border-transparent outline-none font-mono"
              />
              <button
                type="button"
                onClick={() => setForm({ ...form, ownerWallet: '0x7E9A...2D1C' })}
                className="px-3 py-2.5 text-xs font-semibold text-[#028090] border border-[#028090] rounded-xl hover:bg-[#028090] hover:text-white transition-all whitespace-nowrap"
              >
                Paste
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Owner Full Name</label>
            <input
              type="text"
              placeholder="Riya Sharma"
              value={form.ownerName}
              onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
              className="w-full border border-[#C8D4E3] rounded-xl px-3 py-2.5 text-sm bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Document Type</label>
            <select
              value={form.docType}
              onChange={(e) => setForm({ ...form, docType: e.target.value })}
              className="w-full border border-[#C8D4E3] rounded-xl px-3 py-2.5 text-sm bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] focus:border-transparent outline-none"
            >
              <option value="">Select type…</option>
              {docTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Department</label>
            <input
              type="text"
              placeholder="School of Engineering"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              className="w-full border border-[#C8D4E3] rounded-xl px-3 py-2.5 text-sm bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] focus:border-transparent outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Issue Date</label>
              <input
                type="date"
                value={form.issueDate}
                onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
                className="w-full border border-[#C8D4E3] rounded-xl px-3 py-2.5 text-sm bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">
                Expiry Date <span className="text-[#4A5568]/50">(optional)</span>
              </label>
              <input
                type="date"
                value={form.expiryDate}
                onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                className="w-full border border-[#C8D4E3] rounded-xl px-3 py-2.5 text-sm bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Additional Notes</label>
            <textarea
              rows={3}
              placeholder="Any additional information…"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full border border-[#C8D4E3] rounded-xl px-3 py-2.5 text-sm bg-[#F5F8FF] focus:ring-2 focus:ring-[#028090] focus:border-transparent outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={!file || !hash}
            className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#028090] rounded-xl hover:bg-[#1A3A5C] transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
          >
            Preview Registration
          </button>
        </div>
      </form>

      <WalletModal
        open={walletOpen}
        onClose={() => setWalletOpen(false)}
        onConfirm={handleConfirm}
        action="Register Document"
        details={[
          { label: 'Document', value: file?.name ?? '' },
          { label: 'Owner', value: form.ownerName || 'Unknown' },
          { label: 'Type', value: form.docType || 'Document' },
        ]}
      />
    </div>
  )
}
