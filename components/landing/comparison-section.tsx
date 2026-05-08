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
    <section className="bg-[#F5F8FF] py-20" aria-labelledby="comparison-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-[#028090] uppercase tracking-widest mb-2">
            Why Blockchain
          </p>
          <h2
            id="comparison-title"
            className="text-3xl sm:text-4xl font-bold text-[#1A3A5C] text-balance"
          >
            Traditional Systems vs TrueStamp
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Comparison table */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid grid-cols-2 bg-[#1A3A5C]">
              <div className="px-5 py-3">
                <p className="text-sm font-bold text-[#C8D4E3]">Traditional Systems</p>
              </div>
              <div className="px-5 py-3 bg-[#028090]">
                <p className="text-sm font-bold text-white">TrueStamp</p>
              </div>
            </div>
            {rows.map((row, i) => (
              <div
                key={row.traditional}
                className={`grid grid-cols-2 ${i % 2 === 0 ? 'bg-white' : 'bg-[#F5F8FF]'}`}
              >
                <div className="px-5 py-4 flex items-start gap-2 border-r border-[#C8D4E3]">
                  <X className="w-4 h-4 text-[#CC2200] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#4A5568] leading-relaxed">{row.traditional}</span>
                </div>
                <div className="px-5 py-4 flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#0A7A4B] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#1A1A2E] font-medium leading-relaxed">
                    {row.truestamp}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Visual diagram */}
          <div className="bg-white rounded-2xl shadow-lg p-6 space-y-3">
            <h3 className="text-base font-bold text-[#1A3A5C] mb-4">How TrueStamp Works</h3>

            {[
              { label: 'Document', bg: '#EEF2F7', border: '#C8D4E3', text: '#1A3A5C', desc: 'Any file — PDF, image, or DOCX' },
              { label: 'SHA-256 Hash', bg: '#1A3A5C', border: '#1A3A5C', text: '#FFFFFF', desc: 'Unique 256-bit fingerprint', mono: true },
              { label: 'Polygon Smart Contract', bg: '#028090', border: '#028090', text: '#FFFFFF', desc: 'Immutable on-chain registration' },
              { label: 'Blockchain Record', bg: '#EEF2F7', border: '#C8D4E3', text: '#1A3A5C', desc: 'Block #4,821,334 — permanently stored' },
              { label: 'Verifier Gets Result', bg: '#0A7A4B', border: '#0A7A4B', text: '#FFFFFF', desc: 'VALID / TAMPERED / NOT FOUND — in 3 sec' },
            ].map((node, idx, arr) => (
              <div key={node.label} className="relative">
                <div
                  className="rounded-xl px-4 py-3 border-2 flex items-start gap-3"
                  style={{ borderColor: node.border, backgroundColor: node.bg }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{ backgroundColor: node.border, color: node.text === '#FFFFFF' ? '#fff' : '#fff' }}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <p
                      className={`font-bold text-sm ${node.mono ? 'font-mono' : ''}`}
                      style={{ color: node.text }}
                    >
                      {node.label}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: node.text === '#FFFFFF' ? 'rgba(255,255,255,0.75)' : '#4A5568' }}
                    >
                      {node.desc}
                    </p>
                  </div>
                </div>
                {idx < arr.length - 1 && (
                  <div className="flex justify-center my-1">
                    <div className="w-0.5 h-4 bg-[#C8D4E3]" />
                    <div className="w-0 h-0 absolute mt-3 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[#C8D4E3]" />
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
