import { X, Check } from 'lucide-react'

const rows = [
  { traditional: 'Centralized server', truestamp: 'Distributed blockchain nodes' },
  { traditional: 'Manual verification (5–7 days)', truestamp: 'Instant (3 seconds)' },
  { traditional: 'Single point of failure', truestamp: 'Zero downtime — globally distributed' },
  { traditional: 'Forgery possible with Photoshop', truestamp: 'Mathematically impossible' },
  { traditional: 'Notary fees of ₹500–₹2,000', truestamp: 'Zero verification cost' },
  { traditional: 'No audit trail', truestamp: 'Immutable timestamped logs' },
]

export default function ComparisonSection() {
  return (
    <section className="bg-muted py-20" aria-labelledby="comparison-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">
            Why Blockchain
          </p>
          <h2
            id="comparison-title"
            className="text-3xl sm:text-4xl font-bold text-foreground text-balance"
          >
            Traditional Systems vs TrueStamp
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Comparison table */}
          <div className="bg-card rounded-2xl shadow-lg overflow-hidden border border-border">
            <div className="grid grid-cols-2 bg-[#1A3A5C] dark:bg-secondary">
              <div className="px-5 py-3">
                <p className="text-sm font-bold text-[#C8D4E3] dark:text-muted-foreground">Traditional Systems</p>
              </div>
              <div className="px-5 py-3 bg-primary">
                <p className="text-sm font-bold text-primary-foreground">TrueStamp</p>
              </div>
            </div>
            {rows.map((row, i) => (
              <div
                key={row.traditional}
                className={`grid grid-cols-2 ${i % 2 === 0 ? 'bg-card' : 'bg-muted'}`}
              >
                <div className="px-5 py-4 flex items-start gap-2 border-r border-border">
                  <X className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                  <span className="text-xs text-muted-foreground leading-relaxed">{row.traditional}</span>
                </div>
                <div className="px-5 py-4 flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#0A7A4B] shrink-0 mt-0.5" />
                  <span className="text-xs text-foreground font-medium leading-relaxed">
                    {row.truestamp}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Visual diagram */}
          <div className="bg-card rounded-2xl shadow-lg p-6 space-y-3 border border-border">
            <h3 className="text-base font-bold text-foreground mb-4">How TrueStamp Works</h3>

            {[
              { label: 'Document', bg: 'bg-muted', border: 'border-border', text: 'text-foreground', textDesc: 'text-muted-foreground', desc: 'Any file — PDF, image, or DOCX' },
              { label: 'SHA-256 Hash', bg: 'bg-[#1A3A5C] dark:bg-secondary', border: 'border-[#1A3A5C] dark:border-secondary', text: 'text-white dark:text-foreground', textDesc: 'text-white/75 dark:text-muted-foreground', desc: 'Unique 256-bit fingerprint', mono: true },
              { label: 'Polygon Smart Contract', bg: 'bg-primary', border: 'border-primary', text: 'text-primary-foreground', textDesc: 'text-primary-foreground/75', desc: 'Immutable on-chain registration' },
              { label: 'Blockchain Record', bg: 'bg-muted', border: 'border-border', text: 'text-foreground', textDesc: 'text-muted-foreground', desc: 'Block #4,821,334 — permanently stored' },
              { label: 'Verifier Gets Result', bg: 'bg-[#0A7A4B]', border: 'border-[#0A7A4B]', text: 'text-white', textDesc: 'text-white/75', desc: 'VALID / TAMPERED / NOT FOUND — in 3 sec' },
            ].map((node, idx, arr) => (
              <div key={node.label} className="relative">
                <div
                  className={`rounded-xl px-4 py-3 border-2 ${node.border} ${node.bg} flex items-start gap-3`}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 bg-foreground text-background"
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <p
                      className={`font-bold text-sm ${node.mono ? 'font-mono' : ''} ${node.text}`}
                    >
                      {node.label}
                    </p>
                    <p
                      className={`text-xs mt-0.5 ${node.textDesc}`}
                    >
                      {node.desc}
                    </p>
                  </div>
                </div>
                {idx < arr.length - 1 && (
                  <div className="flex justify-center my-1">
                    <div className="w-0.5 h-4 bg-border" />
                    <div className="w-0 h-0 absolute mt-3 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-border" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
