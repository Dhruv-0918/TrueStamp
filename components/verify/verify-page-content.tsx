'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, Lock, Database, AlertTriangle } from 'lucide-react'
import DropVerifier from '@/components/drop-verifier'

const faqItems = [
  {
    q: 'How does SHA-256 hashing work?',
    a: 'SHA-256 (Secure Hash Algorithm 256-bit) is a cryptographic function that converts any input file — regardless of size — into a fixed 64-character hexadecimal string. Even a single changed character in the original document will produce a completely different hash. This makes it mathematically impossible to modify a document without detection.',
    icon: Lock,
  },
  {
    q: 'How does TrueStamp query the blockchain?',
    a: 'When a document is registered, its SHA-256 hash is stored on the Polygon blockchain via a Solidity smart contract. During verification, we recompute the hash in your browser and query the smart contract using the Polygon Mumbai RPC endpoint. The query is read-only and costs nothing — no wallet required for verification.',
    icon: Database,
  },
  {
    q: 'What does "tamper detection" actually mean?',
    a: "If someone modifies a document after it has been registered — even changing a single pixel in an image, or a single character in a PDF — the SHA-256 hash changes entirely. The new hash won't match the one stored on the blockchain, so TrueStamp will flag it as TAMPERED. A REVOKED status means the institution has explicitly invalidated the document after registration.",
    icon: AlertTriangle,
  },
]

export default function VerifyPageContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 page-enter">
      {/* Header */}
      <div className="text-center mb-10">
        <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">
          Instant Blockchain Lookup
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground text-balance mb-3">
          Verify Any Document
        </h1>
        <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
          Upload a document to instantly check its blockchain authenticity.
          No login required. Your file never leaves your device.
        </p>
      </div>

      {/* Main verifier card */}
      <div className="bg-card rounded-2xl shadow-xl border border-border p-6 sm:p-8 mb-8">
        <DropVerifier />
      </div>

      {/* Privacy note */}
      <div className="flex items-start gap-3 bg-primary/5 border border-primary/20 rounded-xl px-4 py-3 mb-8">
        <Lock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          <span className="font-semibold text-foreground">Your privacy is guaranteed.</span>{' '}
          SHA-256 hashing runs entirely in your browser using the native Web Crypto API. The
          original file is never uploaded to any server. Only the computed hash is queried
          against the Polygon blockchain.
        </p>
      </div>

      {/* FAQ accordion */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-foreground mb-4">How Verification Works</h2>
        {faqItems.map((item, idx) => (
          <div
            key={idx}
            className="bg-card rounded-xl border border-border overflow-hidden shadow-sm"
          >
            <button
              className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-muted transition-colors"
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              aria-expanded={openFaq === idx}
            >
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                <item.icon className="w-4 h-4 text-primary" />
              </div>
              <span className="flex-1 font-semibold text-sm text-foreground">{item.q}</span>
              {openFaq === idx ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
              )}
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openFaq === idx ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-5 pb-4 pl-16">
                <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
