'use client'

import { useState, useCallback, useRef } from 'react'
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
} from 'lucide-react'
import { computeSHA256, queryBlockchain, type BlockchainRecord } from '@/lib/mock-data'
import confetti from 'canvas-confetti'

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
      await new Promise((r) => setTimeout(r, 400))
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
          confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 }, colors: ['#028090', '#1A3A5C', '#0A7A4B'] })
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
    multiple: false,
    noClick: state !== 'idle' && state !== 'done',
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

  const formatDate = (ts: number) =>
    new Date(ts).toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
    })

  return (
    <div className="w-full space-y-4">
      {/* Drop Zone */}
      {(state === 'idle' || (state !== 'done' && !result)) && (
        <div
          {...getRootProps()}
          className={`relative rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-200 ${
            compact ? 'min-h-[180px]' : 'min-h-[260px]'
          } flex flex-col items-center justify-center p-6 text-center ${
            isDragActive
              ? 'border-[#028090] bg-[#028090]/5 scale-[1.01]'
              : state !== 'idle'
              ? 'border-[#C8D4E3] bg-[#F5F8FF] cursor-default'
              : 'border-[#028090]/40 bg-[#F5F8FF] hover:border-[#028090] hover:bg-[#028090]/5'
          }`}
        >
          <input {...getInputProps()} />

          {state === 'idle' ? (
            <>
              <div
                className={`${compact ? 'w-12 h-12' : 'w-16 h-16'} bg-[#028090]/10 rounded-2xl flex items-center justify-center mb-4 float-anim`}
              >
                <Upload className={`${compact ? 'w-6 h-6' : 'w-8 h-8'} text-[#028090]`} />
              </div>
              <p className={`font-semibold text-[#1A3A5C] ${compact ? 'text-sm' : 'text-base'}`}>
                {isDragActive ? 'Release to verify' : 'Drop any document here to verify instantly'}
              </p>
              {!compact && (
                <p className="text-sm text-[#4A5568] mt-1">
                  or <span className="text-[#028090] underline underline-offset-2">click to browse</span>
                </p>
              )}
              <p className="text-xs text-[#4A5568]/70 mt-3">
                Supports PDF, PNG, JPG, DOCX, and any file type
              </p>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-[#F5F8FF] rounded-xl flex items-center justify-center border border-[#C8D4E3]">
                  <FileText className="w-5 h-5 text-[#028090]" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-[#1A3A5C] truncate max-w-[200px]">{file?.name}</p>
                  <p className="text-xs text-[#4A5568]">
                    {file ? (file.size / 1024).toFixed(1) + ' KB' : ''}
                  </p>
                </div>
              </div>

              {/* Steps */}
              <div className="w-full max-w-xs space-y-2">
                {STEPS.map((step, idx) => {
                  const isActive = idx === activeStep
                  const isDone = idx < activeStep || (state === 'done' && idx <= 2)
                  return (
                    <div key={step.key} className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isDone
                            ? 'bg-[#0A7A4B] step-check'
                            : isActive
                            ? 'bg-[#028090]'
                            : 'bg-[#EEF2F7] border border-[#C8D4E3]'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        ) : isActive ? (
                          <Loader2 className="w-3 h-3 text-white animate-spin" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-[#C8D4E3]" />
                        )}
                      </div>
                      <p
                        className={`text-xs font-medium ${
                          isDone ? 'text-[#0A7A4B]' : isActive ? 'text-[#028090]' : 'text-[#4A5568]/50'
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  )
                })}
              </div>

              {/* Hash preview while hashing */}
              {hashPreview && (
                <div className="mt-4 w-full max-w-sm bg-[#1A3A5C]/5 rounded-lg px-3 py-2 overflow-hidden">
                  <p className="text-[10px] text-[#028090] font-mono break-all leading-relaxed">
                    {hashPreview}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="slide-up">
          {result.type === 'VALID' && result.record && (
            <div className="rounded-2xl border-l-4 border-[#0A7A4B] bg-white valid-glow overflow-hidden">
              <div className="px-6 py-4 bg-[#0A7A4B]/5 flex items-center gap-3 border-b border-[#0A7A4B]/20">
                <CheckCircle2 className="w-6 h-6 text-[#0A7A4B] shrink-0" />
                <div>
                  <p className="font-bold text-[#0A7A4B] text-base">Document Verified — Authentic</p>
                  <p className="text-xs text-[#4A5568]">Blockchain record found on Polygon</p>
                </div>
                <span className="ml-auto px-3 py-1 bg-[#0A7A4B] text-white text-xs font-bold rounded-full">
                  VALID
                </span>
              </div>
              <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                {[
                  { label: 'Document ID', value: result.record.docId, mono: true },
                  { label: 'Document Type', value: result.record.docType },
                  { label: 'Issued By', value: result.record.issuer },
                  { label: 'Issued To', value: result.record.owner },
                  { label: 'Registration Date', value: formatDate(result.record.registeredAt) },
                  { label: 'Blockchain Network', value: 'Polygon (Mumbai Testnet)' },
                ].map((row) => (
                  <div key={row.label}>
                    <p className="text-[#4A5568] text-xs mb-0.5">{row.label}</p>
                    <p className={`font-semibold text-[#1A3A5C] break-all ${row.mono ? 'font-mono text-xs' : ''}`}>
                      {row.value}
                    </p>
                  </div>
                ))}
                <div className="col-span-full">
                  <p className="text-[#4A5568] text-xs mb-1">Document Hash (SHA-256)</p>
                  <div className="flex items-center gap-2 bg-[#1A3A5C] rounded-xl px-4 py-2.5">
                    <p className="font-mono text-[10px] text-[#028090] break-all flex-1 leading-relaxed">
                      {result.hash}
                    </p>
                    <button
                      onClick={copyHash}
                      className="shrink-0 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                      title="Copy hash"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {copied && <p className="text-xs text-[#0A7A4B] mt-1">✓ Copied to clipboard</p>}
                </div>
              </div>
              <div className="px-6 pb-4 flex gap-3 flex-wrap">
                <a
                  href={`https://mumbai.polygonscan.com/tx/${result.record.txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#028090] border border-[#028090] rounded-xl hover:bg-[#028090] hover:text-white transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  View on Polygonscan
                </a>
                <button
                  onClick={reset}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#4A5568] border border-[#C8D4E3] rounded-xl hover:bg-[#F5F8FF] transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Verify Another
                </button>
              </div>
            </div>
          )}

          {result.type === 'TAMPERED' && (
            <div className="rounded-2xl border-l-4 border-[#CC2200] bg-white shadow-lg overflow-hidden">
              <div className="px-6 py-4 bg-[#CC2200]/5 flex items-center gap-3 border-b border-[#CC2200]/20">
                <XCircle className="w-6 h-6 text-[#CC2200] shrink-0" />
                <div>
                  <p className="font-bold text-[#CC2200] text-base">Document Not Authentic — Tampered</p>
                  <p className="text-xs text-[#4A5568]">This document has been revoked or modified</p>
                </div>
                <span className="ml-auto px-3 py-1 bg-[#CC2200] text-white text-xs font-bold rounded-full">
                  TAMPERED
                </span>
              </div>
              <div className="px-6 py-4 space-y-3 text-sm">
                <p className="text-[#4A5568] leading-relaxed">
                  The SHA-256 hash of this document matches a revoked record on the blockchain.
                  This document was modified or revoked after issuance and cannot be considered authentic.
                </p>
                <div>
                  <p className="text-xs text-[#4A5568] mb-1">Computed Hash</p>
                  <p className="font-mono text-xs text-[#CC2200] bg-[#CC2200]/5 rounded-lg px-3 py-2 break-all">
                    {result.hash}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-4 flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#CC2200] border border-[#CC2200] rounded-xl hover:bg-[#CC2200] hover:text-white transition-all">
                  Report Suspicious Document
                </button>
                <button
                  onClick={reset}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#4A5568] border border-[#C8D4E3] rounded-xl hover:bg-[#F5F8FF] transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Verify Another
                </button>
              </div>
            </div>
          )}

          {result.type === 'NOT_FOUND' && (
            <div className="rounded-2xl border-l-4 border-[#B45309] bg-white shadow-lg overflow-hidden">
              <div className="px-6 py-4 bg-[#B45309]/5 flex items-center gap-3 border-b border-[#B45309]/20">
                <AlertTriangle className="w-6 h-6 text-[#B45309] shrink-0" />
                <div>
                  <p className="font-bold text-[#B45309] text-base">Document Not Registered</p>
                  <p className="text-xs text-[#4A5568]">No blockchain record found</p>
                </div>
                <span className="ml-auto px-3 py-1 bg-[#B45309] text-white text-xs font-bold rounded-full">
                  NOT FOUND
                </span>
              </div>
              <div className="px-6 py-4 space-y-3 text-sm">
                <p className="text-[#4A5568] leading-relaxed">
                  No blockchain record found for this document. It may be unregistered, issued by an
                  unauthorized party, or entirely forged. Contact the issuing institution to verify.
                </p>
                <div>
                  <p className="text-xs text-[#4A5568] mb-1">Computed Hash</p>
                  <p className="font-mono text-xs text-[#B45309] bg-[#B45309]/5 rounded-lg px-3 py-2 break-all">
                    {result.hash}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-4">
                <button
                  onClick={reset}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#4A5568] border border-[#C8D4E3] rounded-xl hover:bg-[#F5F8FF] transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Verify Another Document
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
