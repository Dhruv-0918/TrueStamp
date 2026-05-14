'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Stethoscope, Scale, Landmark, Building2, Landmark as Bank, Home, Briefcase } from 'lucide-react'
import { cn } from '@/lib/utils'

const sectors = [
  {
    icon: GraduationCap,
    name: 'Education',
    stat: '3.5L fake degrees/yr eliminated',
    description: 'Degrees, marksheets, transcripts, and certifications.',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10'
  },
  {
    icon: Stethoscope,
    name: 'Healthcare',
    stat: '1.2L fake medical licenses caught',
    description: 'Medical licenses, prescriptions, and patient records.',
    color: 'text-red-500',
    bg: 'bg-red-500/10'
  },
  {
    icon: Scale,
    name: 'Legal',
    stat: '₹3,200 Cr in fraud prevented',
    description: 'Court orders, affidavits, property deeds, and contracts.',
    color: 'text-purple-500',
    bg: 'bg-purple-500/10'
  },
  {
    icon: Landmark,
    name: 'Government',
    stat: '40M+ documents authenticated',
    description: 'IDs, permits, licenses, and official records.',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10'
  },
  {
    icon: Building2,
    name: 'Corporate',
    stat: '95% faster onboarding KYC',
    description: 'Employment letters, MOUs, and resolutions.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10'
  },
  {
    icon: Bank,
    name: 'Banking',
    stat: '₹800 Cr in KYC fraud stopped',
    description: 'Bank statements, loan documents, and credit reports.',
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10'
  },
  {
    icon: Home,
    name: 'Real Estate',
    stat: '₹1,500 Cr property fraud blocked',
    description: 'Sale deeds, NOCs, and property titles.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10'
  },
  {
    icon: Briefcase,
    name: 'HR & Staffing',
    stat: '60% reduced background checks',
    description: 'Experience letters, salary slips, and contracts.',
    color: 'text-pink-500',
    bg: 'bg-pink-500/10'
  }
]

export default function SectorsSection() {
  return (
    <section className="bg-background py-24 relative overflow-hidden" aria-labelledby="sectors-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-primary uppercase tracking-[0.2em]"
          >
            Universal Impact
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            id="sectors-title"
            className="text-4xl sm:text-5xl font-black text-foreground tracking-tight"
          >
            Built for Every Critical Sector
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium"
          >
            TrueStamp secures the documents that define careers, health, justice, and financial security.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((sector, idx) => (
            <motion.div
              key={sector.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-card rounded-[2rem] p-6 border border-border/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110", sector.bg)}>
                <sector.icon className={cn("w-7 h-7", sector.color)} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{sector.name}</h3>
              <p className={cn("text-xs font-bold mb-4 uppercase tracking-wider", sector.color)}>
                {sector.stat}
              </p>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                {sector.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

