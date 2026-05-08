'use client'

import { useState } from 'react'
import { X, Wallet, Loader2, CheckCircle2 } from 'lucide-react'

interface WalletModalProps {
  open: boolean
  onClose: () => void
  onConfirm: () => Promise<void>
  action: string
  details?: { label: string; value: string }[]
}

export default function WalletModal({ open, onClose, onConfirm, action, details = [] }: WalletModalProps) {
  const [state, setState] = useState<'idle' | 'processing' | 'success'>('idle')

  if (!open) return null

  const handleConfirm = async () => {
    setState('processing')
    await onConfirm()
    setState('success')
    setTimeout(() => {
      setState('idle')
      onClose()
    }, 1800)
  }

  const handleClose = () => {
    if (state === 'idle') onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="bg-card rounded-2xl sm:rounded-2xl shadow-2xl w-full sm:max-w-md mx-0 sm:mx-4 overflow-hidden border border-border"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Confirm Blockchain Transaction"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-muted rounded-xl flex items-center justify-center">
              <Wallet className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-bold text-foreground text-base">Confirm Transaction</h2>
              <p className="text-xs text-muted-foreground">Polygon Mumbai Testnet</p>
            </div>
          </div>
          {state === 'idle' && (
            <button
              onClick={handleClose}
              className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {state === 'success' ? (
            <div className="flex flex-col items-center gap-3 py-4">
              <div className="w-14 h-14 bg-[#0A7A4B]/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-[#0A7A4B]" />
              </div>
              <p className="font-semibold text-[#0A7A4B] text-lg">Transaction Confirmed!</p>
              <p className="text-sm text-muted-foreground text-center">
                Your transaction has been submitted to the Polygon blockchain.
              </p>
            </div>
          ) : state === 'processing' ? (
            <div className="flex flex-col items-center gap-3 py-4">
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
              <p className="font-semibold text-foreground">Processing Transaction...</p>
              <p className="text-sm text-muted-foreground text-center">
                Submitting to Polygon blockchain. Please wait.
              </p>
            </div>
          ) : (
            <>
              <div className="bg-muted rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Action</span>
                  <span className="font-semibold text-foreground">{action}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Network</span>
                  <span className="font-semibold text-primary">Polygon Mumbai</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Estimated Gas</span>
                  <span className="font-semibold text-foreground">~&#8377;0.80</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Your Wallet</span>
                  <span className="font-mono text-xs font-semibold text-foreground">0x1A3B...5C2F</span>
                </div>
                {details.map((d) => (
                  <div key={d.label} className="flex items-start justify-between text-sm gap-2">
                    <span className="text-muted-foreground shrink-0">{d.label}</span>
                    <span className="font-medium text-foreground text-right break-all">{d.value}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground text-center">
                This action will be permanently recorded on the blockchain and cannot be undone.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        {state === 'idle' && (
          <div className="px-6 pb-6 flex gap-3">
            <button
              onClick={handleClose}
              className="flex-1 px-4 py-3 text-sm font-semibold text-muted-foreground border border-border rounded-xl hover:bg-muted transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 px-4 py-3 text-sm font-semibold text-primary-foreground bg-primary rounded-xl hover:bg-primary/90 transition-all shadow-sm"
            >
              Sign &amp; Confirm
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
