'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const stats = [
  { value: '<₹1', label: 'Cost per registration', sublabel: 'via MATIC gas fees', color: 'text-primary' },
  { value: '3 sec', label: 'Verification time', sublabel: 'end-to-end', color: 'text-accent' },
  { value: '7', label: 'Sectors covered', sublabel: 'education to banking', color: 'text-primary' },
  { value: '100%', label: 'Tamper detection', sublabel: 'cryptographically enforced', color: 'text-accent' },
]

export default function StatsBar() {
  return (
    <section className="relative py-12 -mt-10 z-20 px-4" aria-label="Platform statistics">
      <div className="max-w-7xl mx-auto">
        <div className="bg-background/80 backdrop-blur-2xl border border-border/50 rounded-[2.5rem] shadow-2xl shadow-primary/5 p-8 lg:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <span className={cn(
                  "text-4xl sm:text-5xl lg:text-6xl font-black mb-3 tracking-tighter transition-transform group-hover:scale-110 duration-300",
                  stat.color
                )}>
                  {stat.value}
                </span>
                <div className="space-y-1">
                  <span className="block text-base font-bold text-foreground leading-tight">
                    {stat.label}
                  </span>
                  <span className="block text-xs font-medium text-muted-foreground uppercase tracking-widest">
                    {stat.sublabel}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

