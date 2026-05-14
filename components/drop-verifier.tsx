'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import {
  Upload,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Copy,
  ExternalLink,
  Loader2,
  FileText,
  ShieldCheck,
  Calendar,
  User,
  Fingerprint
} from 'lucide-react'
import { computeSHA256, queryBlockchain, type BlockchainRecord } from '@/lib/mock-data'
import confetti from 'canvas-confetti'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

type VerifyState = 'idle' | 'hashing' | 'querying' | 'done'
type ResultType = 'VALID' | 'TAMPERED' | 'NOT_FOUND'

interface VerifyResult {
  type: ResultType
  hash: string
  record?: BlockchainRecord
}

interface DropVerifierProps {
  compact?: boolean
}

const STEPS = [
  { label: 'Computing SHA-256 hash…', key: 'hashing' },
  { label: 'Querying blockchain…', key: 'querying' },
  { label: 'Retrieving record…', key: 'done' },
]

export default function DropVerifier({ compact = false }: DropVerifierProps) {
  const [state, setState] = useState<VerifyState>('idle')
  const [file, setFile] = useState<File | null>(null)
  const [hashPreview, setHashPreview] = useState('')
  const [result, setResult] = useState<VerifyResult | null>(null)
  const [copied, setCopied] = useState(false)
  const [activeStep, setActiveStep] = useState(-1)

  const revealHash = useCallback((hash: string) => {
    let i = 0
    const timer = setInterval(() => {
      setHashPreview(hash.slice(0, i))
      i += 2
      if (i > hash.length) {
        setHashPreview(hash)
        clearInterval(timer)
      }
    }, 20)
  }, [])

  const verify = useCallback(
    async (f: File) => {
      setFile(f)
      setResult(null)
      setActiveStep(0)
      setState('hashing')

      const hash = await computeSHA256(f)
      revealHash(hash)

      setActiveStep(1)
      setState('querying')
      const record = await queryBlockchain(hash)

      setActiveStep(2)
      await new Promise((r) => setTimeout(r, 600))
      setState('done')

      let resultType: ResultType
      if (!record) {
        resultType = 'NOT_FOUND'
      } else if (record.status === 'REVOKED') {
        resultType = 'TAMPERED'
      } else {
        resultType = 'VALID'
      }

      setResult({ type: resultType, hash, record: record ?? undefined })

      if (resultType === 'VALID') {
        setTimeout(() => {
          confetti({ 
            particleCount: 100, 
            spread: 90, 
            origin: { y: 0.6 }, 
            colors: ['#4F46E5', '#06B6D4', '#10B981'] 
          })
        }, 200)
      }
    },
    [revealHash],
  )

  const onDrop = useCallback(
    (accepted: File[]) => {
      if (accepted[0]) verify(accepted[0])
    },
    [verify],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    multiple: false,
    disabled: state !== 'idle',
  })

  const reset = () => {
    setState('idle')
    setFile(null)
    setHashPreview('')
    setResult(null)
    setActiveStep(-1)
  }

  const copyHash = () => {
    if (result?.hash) {
      navigator.clipboard.writeText(result.hash)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {state === 'idle' && (
          <div
            key="idle"
            {...getRootProps()}
            className={cn(
              "group relative cursor-pointer outline-none transition-all duration-300",
              compact ? "p-6" : "p-12"
            )}
          >
            <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            >
            <input {...getInputProps()} />
            <div className={cn(
              "relative rounded-[2rem] border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center text-center",
              isDragActive 
                ? "border-primary bg-primary/5 scale-[0.99]" 
                : "border-border hover:border-primary/50 bg-background/50",
              compact ? "h-48" : "h-80"
            )}>
              <div className="space-y-6">
                <div className="relative mx-auto w-20 h-20 bg-primary/10 rounded-[1.5rem] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Upload className="w-10 h-10 text-primary" />
                  {isDragActive && (
                    <motion.div 
                      layoutId="pulse"
                      className="absolute inset-0 rounded-[1.5rem] bg-primary/20 animate-ping" 
                    />
                  )}
                </div>
                <div className="space-y-2 px-6">
                  <h3 className="text-xl font-bold text-foreground">
                    {isDragActive ? 'Drop it here' : 'Drop your document'}
                  </h3>
                  <p className="text-muted-foreground font-medium">
                    or click to browse your files
                  </p>
                </div>
              </div>
            </div>
            </motion.div>
          </div>
        )}

        {(state === 'hashing' || state === 'querying') && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="p-12 flex flex-col items-center justify-center space-y-10 min-h-[400px]"
          >
            <div className="relative">
              <div className="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-background border border-border rounded-full flex items-center justify-center shadow-lg">
                <Fingerprint className="w-4 h-4 text-primary animate-pulse" />
              </div>
            </div>

            <div className="space-y-6 w-full max-w-sm">
              <div className="space-y-3">
                {STEPS.map((step, i) => (
                  <div key={step.key} className="flex items-center gap-3">
                    <div className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors duration-300",
                      activeStep > i ? "bg-green-500 text-white" : 
                      activeStep === i ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                    )}>
                      {activeStep > i ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className={cn(
                      "text-sm font-bold transition-colors duration-300",
                      activeStep === i ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
              
              {hashPreview && (
                <div className="bg-muted/50 p-4 rounded-xl border border-border/50 overflow-hidden">
                  <p className="text-[10px] font-bold text-primary mb-2 uppercase tracking-widest">Generating Hash</p>
                  <p className="font-mono text-[11px] break-all leading-relaxed text-muted-foreground/80">
                    {hashPreview}
                    <span className="inline-block w-1.5 h-3 bg-primary animate-pulse ml-1" />
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {state === 'done' && result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 space-y-8"
          >
            <div className={cn(
              "rounded-3xl p-8 flex flex-col items-center text-center gap-4 transition-all duration-500",
              result.type === 'VALID' ? "bg-green-500/5 border border-green-500/20" : 
              result.type === 'TAMPERED' ? "bg-red-500/5 border border-red-500/20" : 
              "bg-amber-500/5 border border-amber-500/20"
            )}>
              <div className={cn(
                "w-20 h-20 rounded-[1.5rem] flex items-center justify-center shadow-lg",
                result.type === 'VALID' ? "bg-green-500 text-white" : 
                result.type === 'TAMPERED' ? "bg-red-500 text-white" : 
                "bg-amber-500 text-white"
              )}>
                {result.type === 'VALID' ? <CheckCircle2 className="w-10 h-10" /> : 
                 result.type === 'TAMPERED' ? <XCircle className="w-10 h-10" /> : 
                 <AlertTriangle className="w-10 h-10" />}
              </div>
              
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-foreground tracking-tight">
                  {result.type === 'VALID' ? 'Authentic' : 
                   result.type === 'TAMPERED' ? 'Tampered' : 
                   'Not Found'}
                </h3>
                <p className="text-muted-foreground font-medium max-w-md">
                  {result.type === 'VALID' ? 'This document matches our blockchain registry exactly.' : 
                   result.type === 'TAMPERED' ? 'The document has been modified after registration.' : 
                   'No record found for this document on the blockchain.'}
                </p>
              </div>
            </div>

            {result.record && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-muted/30 p-5 rounded-2xl border border-border/50 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">Issuer</p>
                      <p className="text-sm font-bold text-foreground">{result.record.issuer}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">Date</p>
                      <p className="text-sm font-bold text-foreground">
                        {new Date(result.record.registeredAt).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-muted/30 p-5 rounded-2xl border border-border/50 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">Owner</p>
                      <p className="text-sm font-bold text-foreground truncate w-32">{result.record.owner}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">Doc Type</p>
                      <p className="text-sm font-bold text-foreground">{result.record.docType}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-2xl border border-border/50 relative group">
                <p className="text-[10px] font-bold text-primary mb-2 uppercase tracking-widest">Cryptographic Hash (SHA-256)</p>
                <p className="font-mono text-[11px] break-all leading-relaxed text-foreground/80 pr-10">
                  {result.hash}
                </p>
                <Button 
                  variant="ghost" 
                  size="icon-sm" 
                  onClick={copyHash}
                  className="absolute top-3 right-3 rounded-xl"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  onClick={reset} 
                  variant="outline" 
                  className="flex-1 rounded-2xl h-12 font-bold"
                >
                  <RotateCcw className="w-4 h-4" />
                  Verify Another
                </Button>
                {result.record && (
                  <Button 
                    className="flex-1 rounded-2xl h-12 font-bold group"
                  >
                    View on Explorer
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
