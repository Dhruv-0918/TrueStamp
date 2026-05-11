'use client'

import DropVerifier from '@/components/drop-verifier'
import { motion } from 'framer-motion'

export default function VerifierSection() {
  return (
    <section className="bg-background py-24 relative" aria-labelledby="verifier-section-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-accent uppercase tracking-[0.2em]"
          >
            Live Demo
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            id="verifier-section-title"
            className="text-4xl sm:text-5xl font-black text-foreground tracking-tight"
          >
            Verify a Document Instantly
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium"
          >
            Drop any document below — no login required. Verification happens in under 3 seconds using the Polygon Blockchain.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto relative"
        >
          {/* Decorative background glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-accent/10 blur-2xl rounded-[3rem] -z-10" />
          
          <div className="bg-card/50 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-border/50 p-2 overflow-hidden">
            <DropVerifier />
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center text-xs font-bold text-muted-foreground/40 mt-6 uppercase tracking-widest"
          >
            Your file never leaves your browser • SHA-256 Cryptography
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

