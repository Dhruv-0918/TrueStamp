import InstitutionDashboard from '@/components/dashboard/institution/institution-dashboard'
import { ToastProvider } from '@/components/toast-provider'

export const metadata = {
  title: 'Institution Dashboard — TrueStamp',
  description: 'Manage your institution\'s document registrations on the Polygon blockchain.',
}

export default function InstitutionPage() {
  return (
    <ToastProvider>
      <InstitutionDashboard />
    </ToastProvider>
  )
}
