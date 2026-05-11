'use client'

import { X, Check, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const rows = [
  { traditional: 'Centralized server', truestamp: 'Distributed blockchain nodes' },
  { traditional: 'Manual verification (5–7 days)', truestamp: 'Instant (3 seconds)' },
  { traditional: 'Single point of failure', truestamp: 'Zero downtime — global distribution' },
  { traditional: 'Forgery possible with AI/PS', truestamp: 'Mathematically impossible' },
  { traditional: 'Notary fees (₹500–₹2,000)', truestamp: 'Zero verification cost' },
  { traditional: 'No audit trail', truestamp: 'Immutable timestamped logs' },
]

export default function ComparisonSection() {
  return (
    <section className="bg-background py-24 relative overflow-hidden" aria-labelledby="comparison-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-primary uppercase tracking-[0.2em]"
          >
            The Shift
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            id="comparison-title"
            className="text-4xl sm:text-5xl font-black text-foreground tracking-tight"
          >
            Traditional Systems vs TrueStamp
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Comparison table */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-[2.5rem] shadow-2xl overflow-hidden border border-border/50"
          >
            <div className="grid grid-cols-2">
              <div className="px-8 py-6 bg-muted/50 border-r border-border/50">
                <p className="text-sm font-black text-muted-foreground uppercase tracking-widest">Legacy</p>
              </div>
              <div className="px-8 py-6 bg-primary">
                <p className="text-sm font-black text-primary-foreground uppercase tracking-widest">TrueStamp</p>
              </div>
            </div>
            {rows.map((row, i) => (
              <div
                key={row.traditional}
                className={cn(
                  "grid grid-cols-2 transition-colors",
                  i % 2 === 0 ? "bg-background/50" : "bg-muted/20"
                )}
              >
                <div className="px-8 py-5 flex items-start gap-3 border-r border-border/50 group">
                  <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground font-medium leading-relaxed group-hover:text-foreground transition-colors">{row.traditional}</span>
                </div>
                <div className="px-8 py-5 flex items-start gap-3 group">
                  <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground font-bold leading-relaxed">
                    {row.truestamp}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Visual flow diagram */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-black text-foreground mb-8">Protocol Architecture</h3>

            {[
              { label: 'Document Fingerprinting', icon: '📄', desc: 'SHA-256 local hashing' },
              { label: 'Smart Contract Execution', icon: '⚙️', desc: 'Polygon zkEVM interaction' },
              { label: 'Immutable Ledger', icon: '🔗', desc: 'Global state consensus' },
              { label: 'Instant Verification', icon: '✅', desc: 'Zero-knowledge verification' },
            ].map((node, idx, arr) => (
              <div key={node.label} className="relative">
                <motion.div 
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="bg-card rounded-2xl p-6 border border-border/50 shadow-lg flex items-center gap-6"
                >
                  <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-2xl shadow-inner">
                    {node.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-foreground">{node.label}</h4>
                    <p className="text-sm text-muted-foreground font-medium">{node.desc}</p>
                  </div>
                  <div className="ml-auto text-primary/20 text-4xl font-black italic">
                    {idx + 1}
                  </div>
                </motion.div>
                {idx < arr.length - 1 && (
                  <div className="flex justify-center py-2">
                    <ArrowRight className="w-6 h-6 text-border rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
