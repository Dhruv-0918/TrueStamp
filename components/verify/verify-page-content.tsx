'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, Lock, Database, AlertTriangle, ShieldCheck, Info } from 'lucide-react'
import DropVerifier from '@/components/drop-verifier'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const faqItems = [
  {
    q: 'How does SHA-256 hashing work?',
    a: 'SHA-256 (Secure Hash Algorithm 256-bit) is a cryptographic function that converts any input file — regardless of size — into a fixed 64-character hexadecimal string. Even a single changed character in the original document will produce a completely different hash. This makes it mathematically impossible to modify a document without detection.',
    icon: Lock,
    color: 'text-primary',
    bg: 'bg-primary/10'
  },
  {
    q: 'How does TrueStamp query the blockchain?',
    a: 'When a document is registered, its SHA-256 hash is stored on the Polygon blockchain via a Solidity smart contract. During verification, we recompute the hash in your browser and query the smart contract using the Polygon Mumbai RPC endpoint. The query is read-only and costs nothing — no wallet required for verification.',
    icon: Database,
    color: 'text-accent',
    bg: 'bg-accent/10'
  },
  {
    q: 'What does "tamper detection" actually mean?',
    a: "If someone modifies a document after it has been registered — even changing a single pixel in an image, or a single character in a PDF — the SHA-256 hash changes entirely. The new hash won't match the one stored on the blockchain, so TrueStamp will flag it as TAMPERED. A REVOKED status means the institution has explicitly invalidated the document after registration.",
    icon: AlertTriangle,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10'
  },
]

export default function VerifyPageContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-scale-in">
      {/* Header */}
      <div className="text-center mb-16 space-y-4">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-bold text-primary uppercase tracking-[0.2em]"
        >
          Trust Verification
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl font-black text-foreground tracking-tight"
        >
          Verify <span className="text-primary">Authenticity</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium leading-relaxed"
        >
          Upload a document to instantly check its blockchain record. 
          Verification is fast, secure, and preserves your privacy.
        </motion.p>
      </div>

      {/* Main verifier card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="relative group mb-12"
      >
        <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-accent/10 blur-3xl rounded-[3rem] -z-10 opacity-50 group-hover:opacity-100 transition-opacity" />
        <div className="bg-card/50 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-border/50 p-2 overflow-hidden">
          <DropVerifier />
        </div>
      </motion.div>

      {/* Privacy note */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-start gap-4 bg-muted/50 border border-border/50 rounded-2xl p-6 mb-20"
      >
        <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center shadow-sm shrink-0 mt-1">
          <ShieldCheck className="w-5 h-5 text-primary" />
        </div>
        <div className="space-y-1">
          <p className="font-bold text-foreground">Zero-Knowledge Verification</p>
          <p className="text-sm text-muted-foreground font-medium leading-relaxed">
            Your privacy is guaranteed. SHA-256 hashing runs entirely in your browser using the native Web Crypto API. 
            The original file is never uploaded to any server. Only the computed hash is queried against the Polygon blockchain.
          </p>
        </div>
      </motion.div>

      {/* FAQ accordion */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-8">
          <Info className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-black text-foreground uppercase tracking-wider">Protocol Insights</h2>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          {faqItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              className={cn(
                "bg-card rounded-2xl border transition-all duration-300 overflow-hidden shadow-lg hover:shadow-xl",
                openFaq === idx ? "border-primary/50 shadow-primary/5" : "border-border/50"
              )}
            >
              <button
                className="w-full flex items-center gap-5 px-6 py-6 text-left group"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                aria-expanded={openFaq === idx}
              >
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110", item.bg)}>
                  <item.icon className={cn("w-6 h-6", item.color)} />
                </div>
                <span className="flex-1 font-bold text-lg text-foreground tracking-tight">{item.q}</span>
                <div className={cn(
                  "w-8 h-8 rounded-full bg-muted flex items-center justify-center transition-transform duration-300",
                  openFaq === idx ? "rotate-180 bg-primary/10" : ""
                )}>
                  <ChevronDown className={cn("w-4 h-4", openFaq === idx ? "text-primary" : "text-muted-foreground")} />
                </div>
              </button>
              <AnimatePresence>
                {openFaq === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-8 pl-[4.5rem]">
                      <p className="text-base text-muted-foreground font-medium leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

