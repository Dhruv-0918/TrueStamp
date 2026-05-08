import { Upload, Search, ShieldCheck, ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Register',
    color: '#028090',
    description:
      'Institution uploads a document. The SHA-256 hash is computed instantly in the browser — the original file never leaves the device. The hash is permanently stored on the Polygon blockchain via a smart contract.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Verify',
    color: '#1A3A5C',
    description:
      'Anyone drags and drops a document into TrueStamp. The same SHA-256 algorithm recomputes the hash, which is compared against the blockchain registry in under 3 seconds.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Trusted',
    color: '#0A7A4B',
    description:
      'Valid documents display the issuer name, timestamp, and owner address. Any tampered file — even a single changed pixel — produces a completely different hash, caught instantly.',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-[#F5F8FF] py-20" aria-labelledby="how-it-works-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-[#028090] uppercase tracking-widest mb-2">
            Simple Process
          </p>
          <h2
            id="how-it-works-title"
            className="text-3xl sm:text-4xl font-bold text-[#1A3A5C] text-balance"
          >
            Three Steps to Permanent Trust
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {steps.map((step, idx) => (
            <div key={step.number} className="relative flex flex-col">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-200 p-6 flex flex-col gap-4 flex-1 h-full">
                {/* Step badge */}
                <div className="flex items-center gap-3">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.number}
                  </span>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: step.color + '15' }}
                  >
                    <step.icon className="w-5 h-5" style={{ color: step.color }} />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#1A3A5C]">{step.title}</h3>
                <p className="text-sm text-[#4A5568] leading-relaxed flex-1">{step.description}</p>

                {/* Connector line (not on last) */}
              </div>

              {/* Arrow between cards on desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-4 z-10 -translate-y-1/2">
                  <div className="w-8 h-8 bg-[#EEF2F7] border border-[#C8D4E3] rounded-full flex items-center justify-center shadow-sm">
                    <ArrowRight className="w-4 h-4 text-[#028090]" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
