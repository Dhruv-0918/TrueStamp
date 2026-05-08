'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle2, Shield, Zap, Globe } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-64px)] flex items-center overflow-hidden bg-background">
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#1A3A5C]/5 dark:bg-primary/5 rounded-full translate-y-1/3 -translate-x-1/3" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left — 3/5 */}
          <div className="lg:col-span-3 space-y-7 page-enter">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-4 py-2 rounded-full border border-primary/20">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Powered by Polygon Blockchain
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight text-balance">
              Document Trust,{' '}
              <span className="text-primary">Cryptographically</span>{' '}
              Guaranteed.
            </h1>

            {/* Subheading */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Register, verify, and protect any document across education, healthcare, legal,
              government, and corporate sectors — in under 3 seconds.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/verify"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-primary-foreground bg-primary rounded-xl hover:bg-primary/90 transition-all duration-200 shadow-lg shadow-primary/20"
              >
                Verify a Document
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard/institution"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-foreground border-2 border-border rounded-xl hover:bg-muted transition-all duration-200"
              >
                Register as Institution
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-4 pt-1">
              {[
                { icon: Shield, label: 'SHA-256 Encrypted' },
                { icon: Globe, label: 'Polygon Blockchain' },
                { icon: Zap, label: 'Zero Intermediaries' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-[#0A7A4B] shrink-0" />
                  <span className="font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — 2/5 — Animated document flow illustration */}
          <div className="lg:col-span-2 flex items-center justify-center" aria-hidden>
            <DocumentFlowAnimation />
          </div>
        </div>
      </div>
    </section>
  )
}

function DocumentFlowAnimation() {
  return (
    <div className="relative w-full max-w-[360px] h-[420px]">
      {/* Document node */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 float-anim" style={{ animationDelay: '0s' }}>
        <div className="w-20 h-24 bg-card border-2 border-primary rounded-xl shadow-lg flex flex-col items-center justify-center gap-1 p-2">
          <div className="w-10 h-12 bg-muted rounded-lg border border-border flex flex-col gap-1 p-1.5">
            <div className="h-1 bg-border rounded w-full" />
            <div className="h-1 bg-border rounded w-3/4" />
            <div className="h-1 bg-border rounded w-full" />
            <div className="h-1 bg-border rounded w-1/2" />
          </div>
          <p className="text-[9px] font-bold text-primary">DOCUMENT</p>
        </div>
      </div>

      {/* Arrow down */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 flex flex-col items-center gap-0.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-0.5 h-3 bg-primary rounded"
            style={{ opacity: 1 - i * 0.25, animationDelay: `${i * 0.1}s` }}
          />
        ))}
        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-primary" />
      </div>

      {/* Hash node */}
      <div
        className="absolute top-[140px] left-1/2 -translate-x-1/2 float-anim"
        style={{ animationDelay: '0.5s' }}
      >
        <div className="w-56 bg-[#1A3A5C] dark:bg-card rounded-xl shadow-lg px-4 py-3">
          <p className="text-[8px] text-primary font-semibold mb-1">SHA-256 HASH</p>
          <p className="font-mono text-[9px] text-white/80 dark:text-muted-foreground break-all leading-relaxed">
            a3f9d8c2e1b0
            <br />
            47f6a5d3c9e2
            <br />
            b1f8a0d4e7c6
          </p>
        </div>
      </div>

      {/* Arrow down */}
      <div className="absolute top-[230px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-0.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-0.5 h-3 bg-primary rounded"
            style={{ opacity: 1 - i * 0.25 }}
          />
        ))}
        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-primary" />
      </div>

      {/* Chain node */}
      <div
        className="absolute top-[248px] left-1/2 -translate-x-1/2 float-anim"
        style={{ animationDelay: '1s' }}
      >
        <div className="w-44 bg-primary/10 border-2 border-primary rounded-xl px-4 py-3 flex items-center gap-2">
          <div className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-4 h-5 bg-primary rounded-sm" style={{ opacity: 0.5 + i * 0.25 }} />
            ))}
          </div>
          <div>
            <p className="text-[9px] font-bold text-foreground">POLYGON CHAIN</p>
            <p className="text-[8px] text-muted-foreground">Block #4,821,334</p>
          </div>
        </div>
      </div>

      {/* Arrow down */}
      <div className="absolute top-[320px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-0.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="w-0.5 h-3 bg-[#0A7A4B] rounded" style={{ opacity: 1 - i * 0.25 }} />
        ))}
        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[#0A7A4B]" />
      </div>

      {/* Verified node */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 float-anim pulse-ring"
        style={{ animationDelay: '1.5s' }}
      >
        <div className="w-20 h-20 bg-[#0A7A4B] rounded-full flex items-center justify-center shadow-lg">
          <div className="flex flex-col items-center">
            <CheckCircle2 className="w-7 h-7 text-white" />
            <p className="text-[8px] text-white font-bold mt-0.5">VERIFIED</p>
          </div>
        </div>
      </div>
    </div>
  )
}
