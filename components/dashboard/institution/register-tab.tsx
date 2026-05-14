'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, Loader2, ShieldCheck, CheckCircle2, ArrowRight, RotateCcw, Plus, Info } from 'lucide-react'
import { computeSHA256, simulateRegistration } from '@/lib/mock-data'
import WalletModal from '@/components/wallet-modal'
import { useToast } from '@/components/toast-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const docTypes = [
  'Degree Certificate', 'Marksheet', 'Medical License', 'Court Order',
  'Property Deed', 'Employment Letter', 'Government ID', 'Other',
]

export default function RegisterTab() {
  const { showToast } = useToast()
  const [file, setFile] = useState<File | null>(null)
  const [hash, setHash] = useState('')
  const [hashPreview, setHashPreview] = useState('')
  const [hashing, setHashing] = useState(false)
  const [walletOpen, setWalletOpen] = useState(false)
  const [registered, setRegistered] = useState<{ docId: string; txHash: string } | null>(null)

  const [form, setForm] = useState({
    ownerWallet: '', ownerName: '', docType: '', department: '',
    issueDate: '', expiryDate: '', notes: '',
  })

  const revealHash = (h: string) => {
    let i = 0
    const timer = setInterval(() => {
      setHashPreview(h.slice(0, i))
      i += 3
      if (i > h.length) { setHashPreview(h); clearInterval(timer) }
    }, 18)
  }

  const onDrop = useCallback(async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setFile(f)
    setHashing(true)
    setHash('')
    setHashPreview('')
    const h = await computeSHA256(f)
    setHash(h)
    revealHash(h)
    setHashing(false)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, multiple: false })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || !hash) return
    setWalletOpen(true)
  }

  const handleConfirm = async () => {
    const result = await simulateRegistration({
      hash,
      owner: form.ownerName,
      ownerWallet: form.ownerWallet,
      docType: form.docType || 'Document',
      department: form.department,
      notes: form.notes,
    })
    setRegistered({ docId: result.docId, txHash: result.txHash })
    showToast(`Document registered successfully! ID: ${result.docId}`, 'success')
  }

  if (registered) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-16 gap-10 max-w-2xl mx-auto"
      >
        <div className="relative">
          <div className="w-24 h-24 bg-green-500/10 rounded-[2rem] flex items-center justify-center shadow-xl">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg border-2 border-background"
          >
            <ShieldCheck className="w-4 h-4 text-white" />
          </motion.div>
        </div>

        <div className="text-center space-y-2">
          <h2 className="text-4xl font-black text-foreground tracking-tight">Registration Success</h2>
          <p className="text-muted-foreground font-medium text-lg">Your document is now permanently anchored on Polygon.</p>
        </div>

        <div className="w-full bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-2xl space-y-6">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Document ID</p>
            <p className="text-2xl font-black text-primary font-mono tracking-tighter">{registered.docId}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Transaction Hash</p>
            <p className="text-[11px] font-mono text-muted-foreground break-all bg-muted/30 p-4 rounded-2xl border border-border/50">{registered.txHash}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <Button
            onClick={() => { setRegistered(null); setFile(null); setHash(''); setHashPreview('') }}
            variant="outline"
            className="flex-1 h-14 rounded-2xl font-black text-lg group"
          >
            <RotateCcw className="w-5 h-5 mr-2 group-hover:rotate-180 transition-transform duration-500" />
            Register Another
          </Button>
          <Button className="flex-1 h-14 rounded-2xl font-black text-lg shadow-xl shadow-primary/20">
            View in Dashboard
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="space-y-10 animate-scale-in">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-primary font-bold">
          <Plus className="w-4 h-4" />
          <span className="text-xs uppercase tracking-[0.2em]">New Registration</span>
        </div>
        <h1 className="text-4xl font-black text-foreground tracking-tight">
          Issue <span className="text-primary">Credentials</span>
        </h1>
        <p className="text-muted-foreground font-medium">
          Securely anchor document hashes to the blockchain for instant global verification.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left — Document Upload */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-card rounded-[2.5rem] border border-border/50 p-8 shadow-xl">
            <h2 className="text-xl font-black text-foreground mb-6 uppercase tracking-wider">Document Artifact</h2>

            {/* Drop zone */}
            <div
              {...getRootProps()}
              className={cn(
                "min-h-[300px] rounded-[2rem] border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-8 cursor-pointer",
                isDragActive ? "border-primary bg-primary/5" : 
                file ? "border-green-500/50 bg-green-500/5" : 
                "border-border/50 bg-muted/20 hover:border-primary/50"
              )}
            >
              <input {...getInputProps()} />
              {hashing ? (
                <div className="flex flex-col items-center gap-4">
                  <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  <p className="text-sm font-black text-primary uppercase tracking-widest">Computing SHA-256...</p>
                </div>
              ) : file ? (
                <div className="flex flex-col items-center gap-6 text-center">
                  <div className="w-20 h-20 bg-green-500/10 rounded-3xl flex items-center justify-center shadow-lg">
                    <FileText className="w-10 h-10 text-green-600" />
                  </div>
                  <div>
                    <p className="font-black text-foreground text-lg truncate max-w-[250px]">{file.name}</p>
                    <p className="text-xs font-bold text-muted-foreground mt-1 uppercase tracking-widest">{(file.size / 1024).toFixed(1)} KB</p>
                  </div>
                  <Button variant="ghost" size="sm" className="rounded-xl text-primary font-black uppercase tracking-widest">Change File</Button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-6 text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <p className="font-black text-foreground text-lg">Drop Document Here</p>
                    <p className="text-sm font-medium text-muted-foreground mt-2 px-4">PDF, PNG, or JPG up to 10MB. File never leaves your device.</p>
                  </div>
                </div>
              )}
            </div>

            {hashPreview && (
              <div className="mt-8 bg-muted/50 p-5 rounded-2xl border border-border/50 overflow-hidden">
                <p className="text-[10px] font-black text-primary mb-2 uppercase tracking-[0.2em]">Cryptographic Fingerprint</p>
                <p className="font-mono text-[11px] break-all leading-relaxed text-muted-foreground/80">
                  {hashPreview}
                  <span className="inline-block w-1.5 h-3 bg-primary animate-pulse ml-1" />
                </p>
              </div>
            )}
          </div>

          <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 flex gap-4">
            <Info className="w-6 h-6 text-primary shrink-0" />
            <p className="text-xs font-medium text-primary/80 leading-relaxed">
              TrueStamp computes the hash locally. The original document is not uploaded to our servers, ensuring total privacy and GDPR compliance.
            </p>
          </div>
        </div>

        {/* Right — Metadata Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-card rounded-[2.5rem] border border-border/50 p-8 shadow-xl">
            <h2 className="text-xl font-black text-foreground mb-8 uppercase tracking-wider">Document Metadata</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Owner Wallet Address</Label>
                <Input
                  placeholder="0x..."
                  value={form.ownerWallet}
                  onChange={(e) => setForm({ ...form, ownerWallet: e.target.value })}
                  className="h-12 rounded-xl bg-muted/30 border-border/50 font-bold"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Owner Full Name</Label>
                <Input
                  placeholder="John Doe"
                  value={form.ownerName}
                  onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                  className="h-12 rounded-xl bg-muted/30 border-border/50 font-bold"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Document Type</Label>
                <select
                  value={form.docType}
                  onChange={(e) => setForm({ ...form, docType: e.target.value })}
                  className="w-full h-12 rounded-xl bg-muted/30 border-border/50 font-bold px-3 outline-none focus:ring-2 ring-primary/20 appearance-none"
                >
                  <option value="">Select Type</option>
                  {docTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="space-y-3">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Issuing Department</Label>
                <Input
                  placeholder="e.g. Registrar Office"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="h-12 rounded-xl bg-muted/30 border-border/50 font-bold"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Issue Date</Label>
                <Input
                  type="date"
                  value={form.issueDate}
                  onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
                  className="h-12 rounded-xl bg-muted/30 border-border/50 font-bold"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Expiry Date (Optional)</Label>
                <Input
                  type="date"
                  value={form.expiryDate}
                  onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                  className="h-12 rounded-xl bg-muted/30 border-border/50 font-bold"
                />
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Internal Notes</Label>
              <textarea
                placeholder="Internal reference or metadata..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full min-h-[100px] rounded-xl bg-muted/30 border-border/50 font-bold p-4 outline-none focus:ring-2 ring-primary/20 resize-none"
              />
            </div>

            <div className="mt-10">
              <Button
                type="submit"
                disabled={!file || !hash}
                className="w-full h-16 rounded-2xl font-black text-xl shadow-xl shadow-primary/20"
              >
                Sign & Register on Polygon
              </Button>
            </div>
          </div>
        </div>
      </form>

      <WalletModal
        open={walletOpen}
        onClose={() => setWalletOpen(false)}
        onConfirm={handleConfirm}
        action="Register Document"
        details={[
          { label: 'Document', value: file?.name || 'Document' },
          { label: 'Hash', value: hash },
        ]}
      />
    </div>
  )
}
