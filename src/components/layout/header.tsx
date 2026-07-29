'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Plus, Menu, X, User, ChevronDown, Building2, Home, Compass, PhoneCall } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => setUser(data.user))

    const { data: authListener } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user || null)
    })

    return () => authListener.subscription.unsubscribe()
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/search?purpose=sale', label: 'Buy' },
    { href: '/rent', label: 'Rent' },
    { href: '/commercial', label: 'Commercial' },
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About' },
  ]

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    if (href.startsWith('/search')) return pathname === '/search'
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-card/90 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-serif text-2xl font-bold text-primary tracking-tight">
            Property Square <span className="text-foreground font-sans font-normal text-xl">Indore</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-[15px] font-medium">
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors ${
                  active ? 'text-primary font-semibold' : 'text-foreground/80 hover:text-primary'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-primary rounded-full" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Action Controls */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary/5 px-4 h-10 rounded-full font-medium text-xs transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp</span>
          </a>

          {user ? (
            <Link href="/account/dashboard">
              <Button variant="outline" className="border-border rounded-xl gap-2 font-medium text-xs h-10 px-4">
                <User className="w-4 h-4 text-primary" />
                Account
              </Button>
            </Link>
          ) : (
            <Link href="/login">
              <Button variant="outline" className="border-border rounded-xl gap-2 font-medium text-xs h-10 px-4">
                Sign In
              </Button>
            </Link>
          )}

          <Link href="/account/post-property">
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl gap-1.5 font-medium text-xs h-10 px-5 btn-depth">
              <Plus className="w-4 h-4" />
              Post Property
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2.5 rounded-xl border border-border text-foreground hover:bg-muted/50"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Slide-in Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-20 z-50 lg:hidden flex flex-col bg-background border-t border-border animate-in slide-in-from-top duration-300">
          <nav className="flex-1 p-6 space-y-4 overflow-y-auto">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between p-3.5 rounded-xl text-base font-medium transition-colors ${
                    active ? 'bg-primary/10 text-primary font-bold' : 'text-foreground hover:bg-muted/50'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && <span className="w-2 h-2 rounded-full bg-primary" />}
                </Link>
              )
            })}

            <div className="pt-6 border-t border-border space-y-3">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 border-2 border-emerald-600 text-emerald-700 bg-emerald-50 h-12 rounded-xl font-semibold text-sm"
              >
                <WhatsAppIcon className="w-5 h-5 text-emerald-600" />
                Chat on WhatsApp
              </a>

              {user ? (
                <Link href="/account/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full h-12 rounded-xl text-sm font-medium gap-2">
                    <User className="w-4 h-4 text-primary" />
                    My Account
                  </Button>
                </Link>
              ) : (
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full h-12 rounded-xl text-sm font-medium">
                    Sign In
                  </Button>
                </Link>
              )}

              <Link href="/account/post-property" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full h-12 bg-primary text-white rounded-xl text-sm font-semibold gap-2 btn-depth">
                  <Plus className="w-5 h-5" />
                  Post Free Property
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
