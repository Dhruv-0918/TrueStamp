import DropVerifier from '@/components/drop-verifier'

export default function VerifierSection() {
  return (
    <section className="bg-background py-20" aria-labelledby="verifier-section-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">
            Try It Now
          </p>
          <h2
            id="verifier-section-title"
            className="text-3xl sm:text-4xl font-bold text-foreground text-balance"
          >
            Verify a Document Instantly
          </h2>
          <p className="text-muted-foreground mt-3 text-base max-w-xl mx-auto">
            Drop any document below — no login required. Verification happens in under 3 seconds.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-2xl shadow-xl border border-border p-6 sm:p-8">
            <DropVerifier />
          </div>
          <p className="text-center text-xs text-muted-foreground/60 mt-4">
            Your file is never uploaded. The SHA-256 hash is computed entirely in your browser.
          </p>
        </div>
      </div>
    </section>
  )
}
