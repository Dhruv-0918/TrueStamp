"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ownerDocuments, type OwnerDocument } from '@/lib/mock-data'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  FileText, 
  Download, 
  Share2, 
  ExternalLink,
  Calendar,
  Building2,
  Shield,
  CheckCircle2,
  Copy,
  Check,
  MoreVertical,
  ShieldCheck,
  Clock,
  User,
  ArrowRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function OwnerDocumentsTab() {
  const [documents] = useState<OwnerDocument[]>(ownerDocuments)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDoc, setSelectedDoc] = useState<OwnerDocument | null>(null)
  const [copiedHash, setCopiedHash] = useState<string | null>(null)

  const filteredDocs = documents.filter(doc =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.issuedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.docType.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const copyToClipboard = (hash: string) => {
    navigator.clipboard.writeText(hash)
    setCopiedHash(hash)
    setTimeout(() => setCopiedHash(null), 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'VALID': return 'bg-green-500/10 text-green-600 border-green-500/20'
      case 'EXPIRED': return 'bg-red-500/10 text-red-600 border-red-500/20'
      case 'REVOKED': return 'bg-amber-500/10 text-amber-600 border-amber-500/20'
      default: return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <div className="space-y-10 animate-scale-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs uppercase tracking-[0.2em]">Verified Credentials</span>
          </div>
          <h1 className="text-4xl font-black text-foreground tracking-tight">
            Your Digital <span className="text-primary">Portfolio</span>
          </h1>
          <p className="text-muted-foreground font-medium">
            Manage your cryptographically verified documents on Polygon.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-2xl h-12 font-bold px-6">
            <Download className="w-4 h-4 mr-2" />
            Export All
          </Button>
          <Button className="rounded-2xl h-12 font-bold px-6 shadow-xl shadow-primary/20">
            <Share2 className="w-4 h-4 mr-2" />
            Public Profile
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="Search by title, issuer, or type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-14 bg-card border-border/50 rounded-[1.25rem] text-base font-medium shadow-sm focus:ring-2 ring-primary/10 transition-all"
          />
        </div>
        <div className="flex items-center gap-2 bg-muted/50 p-1.5 rounded-[1.25rem] border border-border/50">
          {['All', 'Valid', 'Revoked'].map((tab) => (
            <button key={tab} className={cn(
              "px-6 py-2 rounded-xl text-sm font-bold transition-all",
              tab === 'All' ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredDocs.map((doc, index) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card 
                className="bg-card border-border/50 rounded-[2rem] hover:border-primary/30 transition-all cursor-pointer group shadow-lg hover:shadow-2xl overflow-hidden"
                onClick={() => setSelectedDoc(doc)}
              >
                <div className="p-8 space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <FileText className="h-7 w-7 text-primary" />
                    </div>
                    <Badge className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest", getStatusColor(doc.status))}>
                      {doc.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-foreground group-hover:text-primary transition-colors line-clamp-1 leading-tight">
                      {doc.title}
                    </h3>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building2 className="w-4 h-4" />
                      <span className="text-sm font-bold">{doc.issuedBy}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Date Issued</p>
                      <div className="flex items-center gap-2 text-foreground font-bold text-xs">
                        <Clock className="w-3 h-3 text-primary" />
                        {doc.issuedOn}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Type</p>
                      <p className="text-foreground font-bold text-xs truncate">{doc.docType}</p>
                    </div>
                  </div>
                </div>

                <div className="px-8 py-4 bg-muted/30 border-t border-border/50 flex items-center justify-between group-hover:bg-primary/5 transition-colors">
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">View Details</span>
                  <ArrowRight className="w-4 h-4 text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {filteredDocs.length === 0 && (
        <div className="py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto">
            <Search className="w-10 h-10 text-muted-foreground/30" />
          </div>
          <h3 className="text-xl font-bold text-foreground">No documents found</h3>
          <p className="text-muted-foreground max-w-xs mx-auto">
            Try adjusting your search query or filters to find what you're looking for.
          </p>
        </div>
      )}
    </div>
  )
}
