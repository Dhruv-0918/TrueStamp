'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ShieldCheck } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Verify', href: '/verify' },
  { label: 'About', href: '/about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
          scrolled ? 'border-b border-[#C8D4E3] shadow-sm' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-[#028090] rounded-lg flex items-center justify-center shadow-sm group-hover:bg-[#1A3A5C] transition-colors duration-200">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="text-[#1A3A5C] font-bold text-xl tracking-tight">
                True<span className="text-[#028090]">Stamp</span>
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 relative ${
                    isActive(link.href)
                      ? 'text-[#028090]'
                      : 'text-[#4A5568] hover:text-[#1A3A5C] hover:bg-[#F5F8FF]'
                  }`}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#028090] rounded-full" />
                  )}
                </Link>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/dashboard/institution"
                className="px-4 py-2 text-sm font-semibold text-[#1A3A5C] border-2 border-[#1A3A5C] rounded-xl hover:bg-[#1A3A5C] hover:text-white transition-all duration-200"
              >
                Institution Login
              </Link>
              <Link
                href="/dashboard/owner"
                className="px-4 py-2 text-sm font-semibold text-white bg-[#028090] rounded-xl hover:bg-[#1A3A5C] transition-all duration-200 shadow-sm"
              >
                My Documents
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg text-[#1A3A5C] hover:bg-[#F5F8FF] transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`md:hidden bg-white border-t border-[#C8D4E3] overflow-hidden transition-all duration-300 ease-in-out ${
            mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive(link.href)
                    ? 'text-[#028090] bg-[#F5F8FF] border-l-2 border-[#028090]'
                    : 'text-[#4A5568] hover:text-[#1A3A5C] hover:bg-[#F5F8FF]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <Link
                href="/dashboard/institution"
                className="w-full text-center px-4 py-3 text-sm font-semibold text-[#1A3A5C] border-2 border-[#1A3A5C] rounded-xl hover:bg-[#1A3A5C] hover:text-white transition-all"
              >
                Institution Login
              </Link>
              <Link
                href="/dashboard/owner"
                className="w-full text-center px-4 py-3 text-sm font-semibold text-white bg-[#028090] rounded-xl hover:bg-[#1A3A5C] transition-all"
              >
                My Documents
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer */}
      <div className="h-16" />
    </>
  )
}
