import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#1A3A5C] dark:bg-card text-white dark:text-foreground border-t border-transparent dark:border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">
                True<span className="text-primary">Stamp</span>
              </span>
            </Link>
            <p className="text-[#C8D4E3] dark:text-muted-foreground text-sm leading-relaxed">
              Cryptographic trust for a fraud-free India.
            </p>
            <p className="text-xs text-[#C8D4E3]/60 dark:text-muted-foreground/60">
              Built on Polygon &nbsp;|&nbsp; Secured by SHA-256 &nbsp;|&nbsp; Open Source
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#C8D4E3] dark:text-muted-foreground uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'Verify Document', href: '/verify' },
                { label: 'Institution Login', href: '/dashboard/institution' },
                { label: 'My Documents', href: '/dashboard/owner' },
                { label: 'About', href: '/about' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#C8D4E3]/80 dark:text-muted-foreground hover:text-primary transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-sm font-semibold text-[#C8D4E3] dark:text-muted-foreground uppercase tracking-wider mb-4">
              Technology
            </h3>
            <ul className="space-y-2 text-sm text-[#C8D4E3]/80 dark:text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Polygon Mumbai Testnet
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                SHA-256 Browser Hashing
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Solidity Smart Contracts
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                IPFS Metadata Storage
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                ERC-721 Document NFTs
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 dark:border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#C8D4E3]/60 dark:text-muted-foreground/60">
          <p>&copy; 2025 TrueStamp. All rights reserved. Submitted for BGI Hackathon 2026.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
