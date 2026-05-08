import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import HeroSection from '@/components/landing/hero-section'
import StatsBar from '@/components/landing/stats-bar'
import HowItWorks from '@/components/landing/how-it-works'
import VerifierSection from '@/components/landing/verifier-section'
import SectorsSection from '@/components/landing/sectors-section'
import ComparisonSection from '@/components/landing/comparison-section'
import { ToastProvider } from '@/components/toast-provider'

export default function Home() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-white">
        <Navbar />
        <main>
          <HeroSection />
          <StatsBar />
          <HowItWorks />
          <VerifierSection />
          <SectorsSection />
          <ComparisonSection />
        </main>
        <Footer />
      </div>
    </ToastProvider>
  )
}
