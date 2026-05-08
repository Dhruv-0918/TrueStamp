"use client"

import { useState } from 'react'
import { OwnerSidebar } from './owner-sidebar'
import { OwnerDocumentsTab } from './owner-documents-tab'
import { OwnerSettingsTab } from './owner-settings-tab'

export type OwnerTab = 'documents' | 'settings'

export default function OwnerDashboard() {
  const [activeTab, setActiveTab] = useState<OwnerTab>('documents')

  return (
    <div className="flex min-h-screen bg-background">
      <OwnerSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-8">
        {activeTab === 'documents' && <OwnerDocumentsTab />}
        {activeTab === 'settings' && <OwnerSettingsTab />}
      </main>
    </div>
  )
}
