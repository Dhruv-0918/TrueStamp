import Link from 'next/link'
import { ShieldCheck, Github, Twitter, Linkedin, Globe, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Footer() {
  return (
    <footer className="bg-card text-foreground border-t border-border/50 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20">
          {/* Brand */}
          <div className="md:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform">
                <ShieldCheck className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-2xl tracking-tight">
                True<span className="text-primary">Stamp</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-base leading-relaxed font-medium">
              Revolutionizing document trust with cryptographic proof. 
              Eliminating fraud one block at a time.
            </p>
            <div className="flex items-center gap-4">
              {[Github, Twitter, Linkedin, Globe].map((Icon, i) => (
                <Button key={i} variant="ghost" size="icon-sm" className="rounded-xl hover:bg-primary/5 hover:text-primary transition-all">
                  <Icon className="w-5 h-5" />
                </Button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-sm font-black text-foreground uppercase tracking-[0.2em]">
              Product
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Verify', href: '/verify' },
                { label: 'Register', href: '/dashboard/institution' },
                { label: 'Owner Portal', href: '/dashboard/owner' },
                { label: 'API Docs', href: '#' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary font-bold transition-all"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-6">
            <h3 className="text-sm font-black text-foreground uppercase tracking-[0.2em]">
              Company
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'About', href: '/about' },
                { label: 'Careers', href: '#' },
                { label: 'Privacy', href: '#' },
                { label: 'Terms', href: '#' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary font-bold transition-all"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter/Status */}
          <div className="md:col-span-4 space-y-6">
            <h3 className="text-sm font-black text-foreground uppercase tracking-[0.2em]">
              System Status
            </h3>
            <div className="bg-muted/50 rounded-2xl p-5 border border-border/50 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground uppercase">Polygon zkEVM</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-black text-green-500 uppercase">Operational</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground uppercase">IPFS Node</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-black text-green-500 uppercase">Operational</span>
                </div>
              </div>
              <div className="pt-2">
                <p className="text-[10px] text-muted-foreground/60 font-medium">
                  Protocol Version: v1.0.4-stable
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-muted-foreground font-medium">
          <div className="flex items-center gap-1">
            <span>&copy; 2026 TrueStamp. Built with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>for India.</span>
          </div>
          <p className="text-xs font-bold text-muted-foreground/40 uppercase tracking-widest">
            BGI Hackathon Submission
          </p>
        </div>
      </div>
    </footer>
  )
}

