'use client'

import { useEffect, useState } from 'react'
import { X, Copy, ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react'
import { type IssuedDocument } from '@/lib/mock-data'

interface DocumentDrawerProps {
  doc: IssuedDocument | null
  onClose: () => void
}

export default function DocumentDrawer({ doc, onClose }: DocumentDrawerProps) {
  const [copied, setCopied] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (doc) {
      requestAnimationFrame(() => setVisible(true))
    } else {
      setVisible(false)
    }
  }, [doc])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const copyHash = () => {
    if (doc) {
      navigator.clipboard.writeText(doc.hash)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (!doc) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[420px] bg-white shadow-2xl flex flex-col transition-transform duration-300 ${
          visible ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Document details"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#C8D4E3]">
          <div>
            <h2 className="font-bold text-[#1A3A5C] text-base">{doc.docId}</h2>
            <p className="text-xs text-[#4A5568]">{doc.docType}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#F5F8FF] transition-colors"
            aria-label="Close drawer"
          >
            <X className="w-4 h-4 text-[#4A5568]" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Status */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#4A5568]">Status</span>
            {doc.status === 'VALID' ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#0A7A4B]/10 text-[#0A7A4B] border border-[#0A7A4B]/20">
                <CheckCircle2 className="w-3.5 h-3.5" /> VALID
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#CC2200]/10 text-[#CC2200] border border-[#CC2200]/20">
                <AlertCircle className="w-3.5 h-3.5" /> REVOKED
              </span>
            )}
          </div>

          {/* Metadata */}
          <div className="space-y-3">
            {[
              { label: 'Owner', value: doc.ownerName },
              { label: 'Wallet Address', value: doc.ownerWallet, mono: true },
              { label: 'Document Type', value: doc.docType },
              { label: 'Issued Date', value: doc.issuedDate },
              { label: 'Expires', value: doc.expiresDate ?? 'No expiry' },
              { label: 'Verifications', value: `${doc.verificationCount} times` },
            ].map((row) => (
              <div key={row.label} className="flex items-start justify-between gap-3 text-sm">
                <span className="text-[#4A5568] shrink-0">{row.label}</span>
                <span className={`font-medium text-[#1A3A5C] text-right break-all ${row.mono ? 'font-mono text-xs' : ''}`}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* Full hash */}
          <div>
            <p className="text-xs font-semibold text-[#4A5568] uppercase tracking-wide mb-2">SHA-256 Hash</p>
            <div className="bg-[#1A3A5C] rounded-xl px-4 py-3 flex items-start gap-3">
              <p className="font-mono text-[10px] text-[#028090] break-all flex-1 leading-relaxed">
                {doc.hash}
              </p>
              <button
                onClick={copyHash}
                className="shrink-0 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Copy hash"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
            {copied && <p className="text-xs text-[#0A7A4B] mt-1">Copied to clipboard</p>}
          </div>

          {/* Timeline */}
          <div>
            <p className="text-xs font-semibold text-[#4A5568] uppercase tracking-wide mb-3">Timeline</p>
            <div className="relative pl-5 space-y-3 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-px before:bg-[#C8D4E3]">
              {[
                { label: 'Registered', date: doc.issuedDate, color: '#0A7A4B' },
                ...(doc.status === 'REVOKED'
                  ? [{ label: 'Revoked', date: 'May 2025', color: '#CC2200' }]
                  : []),
                { label: 'Current Status', date: doc.status, color: doc.status === 'VALID' ? '#028090' : '#CC2200' },
              ].map((event) => (
                <div key={event.label} className="flex items-start gap-3">
                  <div
                    className="w-3 h-3 rounded-full shrink-0 -ml-5 mt-0.5 border-2 border-white"
                    style={{ backgroundColor: event.color }}
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#1A3A5C]">{event.label}</p>
                    <p className="text-[11px] text-[#4A5568]">{event.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* QR code placeholder */}
          <div>
            <p className="text-xs font-semibold text-[#4A5568] uppercase tracking-wide mb-2">QR Code</p>
            <div className="w-24 h-24 bg-[#F5F8FF] border-2 border-[#C8D4E3] rounded-xl flex items-center justify-center">
              <div className="grid grid-cols-5 gap-0.5 p-2">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-[1px]"
                    style={{ backgroundColor: Math.random() > 0.5 ? '#1A3A5C' : 'transparent' }}
                  />
                ))}
              </div>
            </div>
            <p className="text-[10px] text-[#4A5568] mt-1">{doc.docId}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#C8D4E3] flex gap-2">
          <a
            href={`https://mumbai.polygonscan.com/tx/${doc.txHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#028090] border border-[#028090] rounded-xl hover:bg-[#028090] hover:text-white transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Polygonscan
          </a>
          <button className="flex-1 px-4 py-2.5 text-xs font-semibold text-white bg-[#CC2200] rounded-xl hover:bg-red-800 transition-all">
            Revoke Document
          </button>
        </div>
      </div>
    </>
  )
}
