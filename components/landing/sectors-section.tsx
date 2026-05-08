const sectors = [
  {
    icon: '🎓',
    name: 'Education',
    stat: '3.5L fake degrees/yr eliminated',
    description: 'Degrees, marksheets, transcripts, and certifications.',
  },
  {
    icon: '🏥',
    name: 'Healthcare',
    stat: '1.2L fake medical licenses caught',
    description: 'Medical licenses, prescriptions, and patient records.',
  },
  {
    icon: '⚖️',
    name: 'Legal',
    stat: '₹3,200 Cr in fraud prevented',
    description: 'Court orders, affidavits, property deeds, and contracts.',
  },
  {
    icon: '🏛️',
    name: 'Government',
    stat: '40M+ documents authenticated',
    description: 'IDs, permits, licenses, and official government records.',
  },
  {
    icon: '🏢',
    name: 'Corporate',
    stat: '95% faster onboarding KYC',
    description: 'Employment letters, MOUs, board resolutions, and NDAs.',
  },
  {
    icon: '🏦',
    name: 'Banking',
    stat: '₹800 Cr in KYC fraud stopped',
    description: 'Bank statements, loan documents, and credit reports.',
  },
  {
    icon: '🏠',
    name: 'Real Estate',
    stat: '₹1,500 Cr property fraud blocked',
    description: 'Sale deeds, NOCs, property titles, and valuation reports.',
  },
]

export default function SectorsSection() {
  return (
    <section className="bg-white py-20" aria-labelledby="sectors-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-[#028090] uppercase tracking-widest mb-2">
            Use Cases
          </p>
          <h2
            id="sectors-title"
            className="text-3xl sm:text-4xl font-bold text-[#1A3A5C] text-balance"
          >
            Built for Every Critical Sector
          </h2>
          <p className="text-[#4A5568] mt-3 text-base max-w-2xl mx-auto">
            TrueStamp serves institutions where document authenticity has real-world consequences
            — for careers, health, justice, and financial security.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sectors.map((sector, idx) => (
            <div
              key={sector.name}
              className={`bg-[#F5F8FF] rounded-2xl p-5 border-l-4 border-[#028090] hover:shadow-xl hover:border-[#1A3A5C] hover:-translate-y-1 transition-all duration-200 cursor-default ${
                idx === 6 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="text-3xl mb-3">{sector.icon}</div>
              <h3 className="text-base font-bold text-[#1A3A5C] mb-1">{sector.name}</h3>
              <p className="text-xs font-semibold text-[#028090] mb-2">{sector.stat}</p>
              <p className="text-xs text-[#4A5568] leading-relaxed">{sector.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
