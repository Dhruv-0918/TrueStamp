import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import VerifyPageContent from '@/components/verify/verify-page-content'
import { ToastProvider } from '@/components/toast-provider'

export const metadata = {
  title: 'Verify Document — TrueStamp',
  description: 'Upload any document to instantly verify its blockchain authenticity. No login required.',
}

export default function VerifyPage() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <VerifyPageContent />
        </main>
        <Footer />
      </div>
    </ToastProvider>
  )
}

