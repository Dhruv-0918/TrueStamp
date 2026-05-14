'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle2, Shield, Zap, Globe, Sparkles, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/5 text-primary text-sm font-bold px-5 py-2 rounded-2xl border border-primary/10 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              Next-Gen Blockchain Verification
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-6"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tight">
                Secure Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Digital Legacy
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
                The world's fastest document notarization protocol. Verify authenticity 
                with cryptographic certainty on the Polygon blockchain.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/verify">
                <Button size="lg" className="rounded-2xl px-8 h-14 text-lg font-bold shadow-xl shadow-primary/20 group">
                  Verify a Document
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/dashboard/institution">
                <Button variant="outline" size="lg" className="rounded-2xl px-8 h-14 text-lg font-bold border-2">
                  Join as Institution
                </Button>
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-x-8 gap-y-4 pt-4"
            >
              {[
                { icon: Shield, label: 'Military-Grade SHA-256', color: 'text-primary' },
                { icon: Globe, label: 'Global Blockchain Nodes', color: 'text-accent' },
                { icon: Zap, label: 'Instant Settlement', color: 'text-yellow-500' },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-lg bg-background shadow-sm border border-border", color)}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-foreground/80">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — 3D-like Animation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-square">
              {/* Decorative rings */}
              <div className="absolute inset-0 border-2 border-primary/10 rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 border-2 border-accent/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <DocumentFlowAnimation />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function DocumentFlowAnimation() {
  return (
    <div className="relative w-full max-w-[400px] h-[400px] flex items-center justify-center">
      {/* Central Node */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="z-20 w-32 h-40 bg-card border-2 border-primary rounded-2xl shadow-2xl flex flex-col items-center justify-center p-4"
      >
        <ShieldCheck className="w-12 h-12 text-primary mb-2" />
        <div className="w-full space-y-2">
          <div className="h-1.5 bg-primary/20 rounded-full w-full" />
          <div className="h-1.5 bg-primary/20 rounded-full w-2/3" />
        </div>
      </motion.div>

      {/* Floating Elements */}
      {[
        { delay: 0, x: -120, y: -100, icon: Globe },
        { delay: 2, x: 120, y: -80, icon: Zap },
        { delay: 4, x: -100, y: 120, icon: Shield },
        { delay: 1, x: 130, y: 110, icon: Sparkles },
      ].map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0.4, 1, 0.4],
            x: item.x,
            y: item.y + (Math.sin(i) * 10),
            scale: [0.9, 1.1, 0.9]
          }}
          transition={{ 
            duration: 4, 
            delay: item.delay,
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute z-10 p-3 bg-background border border-border rounded-xl shadow-lg"
        >
          <item.icon className="w-6 h-6 text-accent" />
        </motion.div>
      ))}

      {/* Orbiting particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-primary/30 rounded-full"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            width: `${150 + i * 30}px`,
            height: `${150 + i * 30}px`,
            border: '1px solid rgba(var(--primary), 0.1)',
            borderRadius: '50%',
          }}
        />
      ))}
    </div>
  )
}
