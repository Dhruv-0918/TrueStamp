// ─────────────────────────────────────────────────────────────────────────────
// TrueStamp — Mock Blockchain Registry & Data
// ─────────────────────────────────────────────────────────────────────────────

export type DocStatus = 'VALID' | 'REVOKED'

export interface BlockchainRecord {
  docId: string
  hash: string
  issuer: string
  issuerWallet: string
  owner: string
  ownerWallet: string
  docType: string
  registeredAt: number   // unix ms
  expiresAt?: number
  txHash: string
  status: DocStatus
  department?: string
  notes?: string
}

// Pre-populated registry for instant demo verification
export const blockchainRegistry = new Map<string, BlockchainRecord>([
  [
    'a3f9d8c2e1b047f6a5d3c9e2b1f8a0d4e7c6b5a4d3e2f1b0c9d8e7f6a5b4c3d2',
    {
      docId: 'DOC-2025-001001',
      hash: 'a3f9d8c2e1b047f6a5d3c9e2b1f8a0d4e7c6b5a4d3e2f1b0c9d8e7f6a5b4c3d2',
      issuer: 'Medicaps University',
      issuerWallet: '0x1A3B...5C2F',
      owner: 'Riya Sharma',
      ownerWallet: '0x7E9A...2D1C',
      docType: 'B.Tech Degree — Computer Science',
      registeredAt: new Date('2025-05-12T10:30:00').getTime(),
      expiresAt: undefined,
      txHash: '0xabc123def456789012345678901234567890abcd',
      status: 'VALID',
      department: 'School of Engineering',
    },
  ],
  [
    'b2e8c7d1a0f9e6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1',
    {
      docId: 'DOC-2025-001002',
      hash: 'b2e8c7d1a0f9e6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1',
      issuer: 'AIIMS New Delhi',
      issuerWallet: '0x3C5D...7E1A',
      owner: 'Riya Sharma',
      ownerWallet: '0x7E9A...2D1C',
      docType: 'Medical License — MBBS',
      registeredAt: new Date('2024-11-20T14:15:00').getTime(),
      txHash: '0xdef789abc123456789012345678901234567890ef',
      status: 'VALID',
      department: 'Department of Medical Education',
    },
  ],
  [
    'c1d7b6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7',
    {
      docId: 'DOC-2025-001003',
      hash: 'c1d7b6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7',
      issuer: 'Supreme Court of India',
      issuerWallet: '0x5E7F...9A3B',
      owner: 'Riya Sharma',
      ownerWallet: '0x7E9A...2D1C',
      docType: 'Court Order — Property Transfer',
      registeredAt: new Date('2025-03-08T09:00:00').getTime(),
      txHash: '0x123abc456def789012345678901234567890abcdef',
      status: 'VALID',
      department: 'Civil Bench',
    },
  ],
  [
    'd4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3',
    {
      docId: 'DOC-2025-001004',
      hash: 'd4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3',
      issuer: 'CBSE Board',
      issuerWallet: '0x9B1C...3D5E',
      owner: 'Arjun Mehta',
      ownerWallet: '0x4F8A...6C2E',
      docType: 'Class XII Marksheet',
      registeredAt: new Date('2024-07-15T11:45:00').getTime(),
      txHash: '0x789def012abc345678901234567890abcdef12345',
      status: 'VALID',
      department: 'Examination Board',
    },
  ],
  [
    'e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4',
    {
      docId: 'DOC-2025-000892',
      hash: 'e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4',
      issuer: 'Infosys HR Department',
      issuerWallet: '0x2A4B...8C0D',
      owner: 'Priya Nair',
      ownerWallet: '0x1D3E...5F7A',
      docType: 'Employment Letter',
      registeredAt: new Date('2025-01-03T08:30:00').getTime(),
      expiresAt: new Date('2026-01-03T08:30:00').getTime(),
      txHash: '0xabc012def345678901234567890abcdef678901',
      status: 'REVOKED',
      department: 'Human Resources',
      notes: 'Revoked due to contract termination',
    },
  ],
  [
    'f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5',
    {
      docId: 'DOC-2025-001156',
      hash: 'f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5',
      issuer: 'SBI Bank',
      issuerWallet: '0x6G8H...0I2J',
      owner: 'Vikram Singh',
      ownerWallet: '0x3K5L...7M9N',
      docType: 'Bank Statement',
      registeredAt: new Date('2025-04-22T16:00:00').getTime(),
      txHash: '0xdef456abc789012345678901234567890abc123',
      status: 'VALID',
      department: 'Retail Banking',
    },
  ],
])

// ─── Institution Dashboard Mock Data ────────────────────────────────────────

export interface IssuedDocument {
  id: string
  docId: string
  ownerName: string
  ownerWallet: string
  docType: string
  issuedDate: string
  expiresDate?: string
  status: DocStatus
  hash: string
  txHash: string
  verificationCount: number
}

export const institutionDocuments: IssuedDocument[] = [
  {
    id: '1',
    docId: 'DOC-2025-001247',
    ownerName: 'Riya Sharma',
    ownerWallet: '0x7E9A...2D1C',
    docType: 'B.Tech Degree',
    issuedDate: '12 May 2025',
    status: 'VALID',
    hash: 'a3f9d8c2e1b047f6a5d3c9e2b1f8a0d4',
    txHash: '0xabc123def456789012345678901234567890abcd',
    verificationCount: 14,
  },
  {
    id: '2',
    docId: 'DOC-2025-001246',
    ownerName: 'Arjun Mehta',
    ownerWallet: '0x4F8A...6C2E',
    docType: 'M.Tech Degree',
    issuedDate: '12 May 2025',
    status: 'VALID',
    hash: 'b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2',
    txHash: '0xdef789abc123456789012345678901234567890ef',
    verificationCount: 7,
  },
  {
    id: '3',
    docId: 'DOC-2025-001245',
    ownerName: 'Priya Nair',
    ownerWallet: '0x1D3E...5F7A',
    docType: 'MBA Certificate',
    issuedDate: '11 May 2025',
    status: 'VALID',
    hash: 'c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9',
    txHash: '0x123abc456def789012345678901234567890abcdef',
    verificationCount: 3,
  },
  {
    id: '4',
    docId: 'DOC-2025-001244',
    ownerName: 'Vikram Singh',
    ownerWallet: '0x3K5L...7M9N',
    docType: 'B.Sc Degree',
    issuedDate: '11 May 2025',
    status: 'REVOKED',
    hash: 'd1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6',
    txHash: '0x456def789abc012345678901234567890def1234',
    verificationCount: 2,
  },
  {
    id: '5',
    docId: 'DOC-2025-001243',
    ownerName: 'Sneha Patel',
    ownerWallet: '0x8O0P...2Q4R',
    docType: 'Diploma Certificate',
    issuedDate: '10 May 2025',
    status: 'VALID',
    hash: 'e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3',
    txHash: '0x789abc012def345678901234567890abc456789',
    verificationCount: 9,
  },
  {
    id: '6',
    docId: 'DOC-2025-001242',
    ownerName: 'Rohan Gupta',
    ownerWallet: '0x5S7T...9U1V',
    docType: 'B.Tech Degree',
    issuedDate: '09 May 2025',
    status: 'VALID',
    hash: 'f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0',
    txHash: '0xabc345def678901234567890123456789012345',
    verificationCount: 5,
  },
  {
    id: '7',
    docId: 'DOC-2025-001241',
    ownerName: 'Ananya Roy',
    ownerWallet: '0x2W4X...6Y8Z',
    docType: 'M.Sc Certificate',
    issuedDate: '08 May 2025',
    status: 'VALID',
    hash: 'a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7',
    txHash: '0xdef012abc345678901234567890abcdef90123',
    verificationCount: 11,
  },
  {
    id: '8',
    docId: 'DOC-2025-001240',
    ownerName: 'Karan Verma',
    ownerWallet: '0x1A2B...3C4D',
    docType: 'Ph.D Certificate',
    issuedDate: '07 May 2025',
    expiresDate: '07 May 2030',
    status: 'VALID',
    hash: 'b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4',
    txHash: '0x678abc901def234567890123456789012abc678',
    verificationCount: 18,
  },
  {
    id: '9',
    docId: 'DOC-2025-001239',
    ownerName: 'Meera Iyer',
    ownerWallet: '0x5E6F...7G8H',
    docType: 'Provisional Certificate',
    issuedDate: '06 May 2025',
    expiresDate: '06 Nov 2025',
    status: 'VALID',
    hash: 'c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1',
    txHash: '0x901def234abc567890123456789012345def901',
    verificationCount: 6,
  },
  {
    id: '10',
    docId: 'DOC-2025-001238',
    ownerName: 'Dev Kapoor',
    ownerWallet: '0x9I0J...1K2L',
    docType: 'Marksheet',
    issuedDate: '05 May 2025',
    status: 'REVOKED',
    hash: 'd3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8',
    txHash: '0x234abc567def890123456789012345678abc234',
    verificationCount: 1,
  },
]

export const monthlyRegistrations = [
  { month: 'Dec', count: 89 },
  { month: 'Jan', count: 124 },
  { month: 'Feb', count: 143 },
  { month: 'Mar', count: 198 },
  { month: 'Apr', count: 267 },
  { month: 'May', count: 247 },
]

// ─── Owner Dashboard Mock Data ───────────────────────────────────────────────

export interface OwnerDocument {
  id: string
  docId: string
  title: string
  docType: string
  icon: string
  issuedBy: string
  issuedOn: string
  expiresOn?: string
  status: DocStatus
  hash: string
  txHash: string
  verificationCount: number
  verificationHistory: VerificationEvent[]
}

export interface VerificationEvent {
  id: string
  verifiedAt: string
  verifiedBy: string
  location: string
  result: 'VALID' | 'ATTEMPTED'
}

export const ownerDocuments: OwnerDocument[] = [
  {
    id: '1',
    docId: 'DOC-2025-001001',
    title: 'B.Tech Degree — Computer Science',
    docType: 'Degree Certificate',
    icon: '🎓',
    issuedBy: 'Medicaps University',
    issuedOn: '12 May 2025',
    status: 'VALID',
    hash: 'a3f9d8c2e1b047f6a5d3c9e2b1f8a0d4e7c6b5a4d3e2f1b0c9d8e7f6a5b4c3d2',
    txHash: '0xabc123def456789012345678901234567890abcd',
    verificationCount: 14,
    verificationHistory: [
      { id: 'v1', verifiedAt: '08 May 2025, 14:32', verifiedBy: 'Infosys HR', location: 'Bengaluru', result: 'VALID' },
      { id: 'v2', verifiedAt: '05 May 2025, 10:15', verifiedBy: 'TCS Recruiter', location: 'Mumbai', result: 'VALID' },
      { id: 'v3', verifiedAt: '02 May 2025, 16:00', verifiedBy: 'Wipro HR Portal', location: 'Hyderabad', result: 'VALID' },
    ],
  },
  {
    id: '2',
    docId: 'DOC-2025-001002',
    title: 'Medical License — MBBS',
    docType: 'Medical License',
    icon: '🏥',
    issuedBy: 'AIIMS New Delhi',
    issuedOn: '20 Nov 2024',
    status: 'VALID',
    hash: 'b2e8c7d1a0f9e6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1',
    txHash: '0xdef789abc123456789012345678901234567890ef',
    verificationCount: 8,
    verificationHistory: [
      { id: 'v4', verifiedAt: '06 May 2025, 09:00', verifiedBy: 'Apollo Hospitals', location: 'Chennai', result: 'VALID' },
      { id: 'v5', verifiedAt: '28 Apr 2025, 11:20', verifiedBy: 'Fortis Healthcare', location: 'Delhi', result: 'VALID' },
    ],
  },
  {
    id: '3',
    docId: 'DOC-2025-001003',
    title: 'Court Order — Property Transfer',
    docType: 'Legal Document',
    icon: '⚖️',
    issuedBy: 'Supreme Court of India',
    issuedOn: '08 Mar 2025',
    status: 'VALID',
    hash: 'c1d7b6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7',
    txHash: '0x123abc456def789012345678901234567890abcdef',
    verificationCount: 3,
    verificationHistory: [
      { id: 'v6', verifiedAt: '10 Apr 2025, 14:00', verifiedBy: 'HDFC Home Loans', location: 'Pune', result: 'VALID' },
    ],
  },
  {
    id: '4',
    docId: 'DOC-2025-001156',
    title: 'Bank Statement — Q1 2025',
    docType: 'Financial Document',
    icon: '🏦',
    issuedBy: 'SBI Bank',
    issuedOn: '22 Apr 2025',
    expiresOn: '22 Apr 2026',
    status: 'VALID',
    hash: 'f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5',
    txHash: '0xdef456abc789012345678901234567890abc123',
    verificationCount: 2,
    verificationHistory: [
      { id: 'v7', verifiedAt: '25 Apr 2025, 15:30', verifiedBy: 'Visa Application Portal', location: 'Online', result: 'VALID' },
    ],
  },
  {
    id: '5',
    docId: 'DOC-2024-000312',
    title: 'Class XII Marksheet',
    docType: 'Academic Record',
    icon: '📋',
    issuedBy: 'CBSE Board',
    issuedOn: '15 Jul 2024',
    status: 'VALID',
    hash: 'd4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3',
    txHash: '0x789def012abc345678901234567890abcdef12345',
    verificationCount: 5,
    verificationHistory: [
      { id: 'v8', verifiedAt: '01 May 2025, 10:00', verifiedBy: 'University Admissions', location: 'Indore', result: 'VALID' },
    ],
  },
  {
    id: '6',
    docId: 'DOC-2025-000731',
    title: 'Government ID — Aadhaar Verification',
    docType: 'Government ID',
    icon: '🏛️',
    issuedBy: 'UIDAI',
    issuedOn: '01 Jan 2025',
    status: 'VALID',
    hash: 'e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4',
    txHash: '0x456abc789def012345678901234567890abc9012',
    verificationCount: 23,
    verificationHistory: [
      { id: 'v9', verifiedAt: '07 May 2025, 12:00', verifiedBy: 'KYC Verification Portal', location: 'Online', result: 'VALID' },
      { id: 'v10', verifiedAt: '03 May 2025, 09:45', verifiedBy: 'ICICI Bank Branch', location: 'Mumbai', result: 'VALID' },
    ],
  },
]

// ─── Blockchain query simulator ──────────────────────────────────────────────

export async function queryBlockchain(hash: string): Promise<BlockchainRecord | null> {
  await new Promise((r) => setTimeout(r, 1800 + Math.random() * 800))
  return blockchainRegistry.get(hash) ?? null
}

export async function simulateRegistration(data: Partial<BlockchainRecord>): Promise<{ success: boolean; docId: string; txHash: string }> {
  await new Promise((r) => setTimeout(r, 2200 + Math.random() * 800))
  const docId = `DOC-2025-${String(1248 + Math.floor(Math.random() * 100)).padStart(6, '0')}`
  const txHash = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
  if (data.hash) {
    blockchainRegistry.set(data.hash, {
      docId,
      hash: data.hash,
      issuer: data.issuer || 'Medicaps University',
      issuerWallet: '0x1A3B...5C2F',
      owner: data.owner || 'Unknown',
      ownerWallet: data.ownerWallet || '0x0000...0000',
      docType: data.docType || 'Document',
      registeredAt: Date.now(),
      txHash,
      status: 'VALID',
      department: data.department,
      notes: data.notes,
    })
  }
  return { success: true, docId, txHash }
}

export async function computeSHA256(file: File): Promise<string> {
  const buffer = await file.arrayBuffer()
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}
