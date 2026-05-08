import OwnerDashboard from '@/components/dashboard/owner/owner-dashboard'
import { ToastProvider } from '@/components/toast-provider'

export const metadata = {
  title: 'My Documents — TrueStamp',
  description: 'View and share your blockchain-authenticated documents.',
}

export default function OwnerPage() {
  return (
    <ToastProvider>
      <OwnerDashboard />
    </ToastProvider>
  )
}
