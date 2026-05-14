'use client'

import { Upload, Search, ShieldCheck, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Register',
    color: 'bg-primary',
    textColor: 'text-primary',
    description:
      'Institution uploads a document. The SHA-256 hash is computed instantly in the browser — the original file never leaves the device.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Verify',
    color: 'bg-accent',
    textColor: 'text-accent',
    description:
      'Anyone drags and drops a document into TrueStamp. The hash is compared against the blockchain registry in under 3 seconds.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Trusted',
    color: 'bg-green-600',
    textColor: 'text-green-600',
    description:
      'Valid documents display issuer name and timestamp. Any tampered file is caught instantly with cryptographic certainty.',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-background py-24 relative overflow-hidden" aria-labelledby="how-it-works-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-primary uppercase tracking-[0.2em]"
          >
            The Protocol
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            id="how-it-works-title"
            className="text-4xl sm:text-5xl font-black text-foreground tracking-tight"
          >
            Three Steps to Permanent Trust
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {steps.map((step, idx) => (
            <motion.div 
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative"
            >
              <div className="h-full bg-card rounded-[2rem] border border-border/50 p-8 flex flex-col gap-6 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2">
                <div className="flex items-center justify-between">
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg", step.color)}>
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-5xl font-black text-foreground/5 italic">
                    {step.number}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className={cn("text-2xl font-bold", step.textColor)}>{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connector line for desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 z-10 -translate-y-1/2">
                  <motion.div 
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <ArrowRight className="w-6 h-6 text-muted-foreground/30" />
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

