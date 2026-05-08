import DropVerifier from '@/components/drop-verifier'

export default function VerifierSection() {
  return (
    <section className="bg-white py-20" aria-labelledby="verifier-section-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-[#028090] uppercase tracking-widest mb-2">
            Try It Now
          </p>
          <h2
            id="verifier-section-title"
            className="text-3xl sm:text-4xl font-bold text-[#1A3A5C] text-balance"
          >
            Verify a Document Instantly
          </h2>
          <p className="text-[#4A5568] mt-3 text-base max-w-xl mx-auto">
            Drop any document below — no login required. Verification happens in under 3 seconds.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-[#C8D4E3] p-6 sm:p-8">
            <DropVerifier />
          </div>
          <p className="text-center text-xs text-[#4A5568]/60 mt-4">
            Your file is never uploaded. The SHA-256 hash is computed entirely in your browser.
          </p>
        </div>
      </div>
    </section>
  )
}
