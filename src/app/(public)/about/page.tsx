import Link from 'next/link'
import { 
  Building2, 
  Users, 
  ShieldCheck, 
  MapPin, 
  Search, 
  Plus, 
  PhoneCall, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  Award,
  ArrowRight
} from 'lucide-react'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import Breadcrumbs from '@/components/ui/breadcrumbs'
import { Button } from '@/components/ui/button'

export const metadata = {
  title: 'About Us | Property Square Indore — Real Estate Marketplace',
  description: 'Learn how Property Square connects property buyers, tenants, owners, agents, and builders across Indore and Madhya Pradesh with verified listings.'
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* 1. Brand Ecosystem Hero */}
      <section className="relative w-full bg-gradient-to-b from-[#F5F0E7] via-background to-background py-16 lg:py-24 px-6 overflow-hidden border-b border-border">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-accent/10 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-[1400px] mx-auto relative z-10">
          <Breadcrumbs items={[{ label: 'About Us' }]} />

          <div className="max-w-3xl mt-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3.5 py-1 rounded-full text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5" /> INDORE-FIRST REAL ESTATE DISCOVERY PLATFORM
            </div>

            <h1 className="font-serif text-4xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight mb-6">
              Reimagining Property Discovery for Indore & Beyond
            </h1>

            <p className="text-muted-foreground text-base lg:text-xl leading-relaxed mb-8">
              Property Square is built to serve home seekers, tenants, property owners, real estate agents, and township developers across Madhya Pradesh with total transparency.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/search">
                <Button className="h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-sm btn-depth gap-2">
                  <Search className="w-4 h-4" />
                  Explore Properties
                </Button>
              </Link>

              <Link href="/account/post-property">
                <Button variant="outline" className="h-12 px-8 border-2 border-primary text-primary hover:bg-primary/5 rounded-xl font-bold text-sm gap-2">
                  <Plus className="w-4 h-4" />
                  List Your Property Free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are: The 5 Platform Roles */}
      <section className="py-20 px-6 bg-card border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-3">Who We Connect</h2>
            <p className="text-muted-foreground text-sm">Empowering all stakeholders in the real estate ecosystem.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { title: 'Home Buyers', desc: 'Find verified 1-4 BHK flats, plots, and villas with direct owner & builder contacts.', icon: Search },
              { title: 'Tenants', desc: 'Browse furnished flats and independent houses with verified deposit and rent terms.', icon: Building2 },
              { title: 'Property Owners', desc: 'Post residential or commercial properties free and receive verified buyer leads.', icon: Plus },
              { title: 'Real Estate Agents', desc: 'Manage listing inventory and connect with active buyers across Indore.', icon: Users },
              { title: 'Township Builders', desc: 'Showcase RERA registered projects, floor plans, and capture brochure downloads.', icon: Award }
            ].map((role, idx) => {
              const Icon = role.icon
              return (
                <div key={idx} className="bg-background border border-border p-6 rounded-2xl depth-card depth-card-hover text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-foreground mb-2">{role.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{role.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="py-20 px-6 bg-background border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-3">What We Do</h2>
            <p className="text-muted-foreground text-sm">Core platform capabilities engineered for accuracy and speed.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Verified Property Inventory', desc: 'Every submitted listing undergoes moderation review for duplicate prevention and score checks.' },
              { title: 'Locality & City Intelligence', desc: 'Canonical location hierarchy mapping Indore localities (Vijay Nagar, Palasia, Super Corridor, Bypass).' },
              { title: 'Direct WhatsApp Leads', desc: 'Instant WhatsApp integration allowing buyers and tenants to reach owners directly without middlemen.' },
              { title: 'Commercial & Rental Hubs', desc: 'Specialized filtering engines tailored specifically for rental terms and commercial office specifications.' },
              { title: 'RERA Builder Showcases', desc: 'Dedicated project portals with verified RERA IDs, tower counts, and floor plan brochure downloads.' },
              { title: 'Site Visit Scheduling', desc: 'Seamless online appointment booking between buyers, escorts, and property owners.' }
            ].map((service, idx) => (
              <div key={idx} className="bg-card border border-border p-6 rounded-2xl depth-card space-y-3">
                <div className="w-8 h-8 rounded-xl bg-accent/20 text-accent font-bold text-sm flex items-center justify-center font-serif">
                  0{idx + 1}
                </div>
                <h3 className="font-serif font-bold text-lg text-foreground">{service.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-20 px-6 bg-card border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-6 leading-tight">
                Why Property Square is Indore's Trusted Portal
              </h2>
              <div className="space-y-4 text-sm text-muted-foreground">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-foreground block">Verified Local Data</strong>
                    No phantom listings or inaccurate pricing. Every property is tied to canonical Indore localities.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-foreground block">Zero Hidden Fees</strong>
                    Free listing creation for individual property owners with direct buyer lead delivery.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-foreground block">Privacy & Security First</strong>
                    Phone numbers are protected with server-side masking to prevent spam callers.
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background border border-border p-8 rounded-3xl depth-floating space-y-6">
              <h3 className="font-serif font-bold text-xl text-foreground">Indore Market Reach</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-2 border-primary pl-4">
                  <span className="text-3xl font-bold text-foreground font-serif">50+</span>
                  <span className="text-xs text-muted-foreground block mt-1">Indore Localities</span>
                </div>
                <div className="border-l-2 border-primary pl-4">
                  <span className="text-3xl font-bold text-foreground font-serif">100%</span>
                  <span className="text-xs text-muted-foreground block mt-1">RERA Verified Projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works (Seeker vs Provider) */}
      <section className="py-20 px-6 bg-background border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-3">How It Works</h2>
            <p className="text-muted-foreground text-sm">Simple, transparent steps for buyers, tenants & property owners.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Seeker Flow */}
            <div className="bg-card border border-border p-8 rounded-3xl depth-card space-y-6">
              <h3 className="font-serif font-bold text-xl text-primary flex items-center gap-2">
                <Search className="w-5 h-5" /> For Property Seekers & Tenants
              </h3>
              <ol className="space-y-4 text-xs text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">1</span>
                  <span><strong>Search & Filter:</strong> Choose Buy, Rent, or Commercial and filter by locality, BHK, and budget.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">2</span>
                  <span><strong>Review Details:</strong> Inspect photos, rental deposit terms, commercial specifications, or floor plans.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">3</span>
                  <span><strong>Connect Directly:</strong> Trigger a WhatsApp chat or submit a site visit request online.</span>
                </li>
              </ol>
            </div>

            {/* Provider Flow */}
            <div className="bg-card border border-border p-8 rounded-3xl depth-card space-y-6">
              <h3 className="font-serif font-bold text-xl text-primary flex items-center gap-2">
                <Plus className="w-5 h-5" /> For Property Owners & Agents
              </h3>
              <ol className="space-y-4 text-xs text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">1</span>
                  <span><strong>Post Property:</strong> Enter property details, upload photos, and set pricing terms.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">2</span>
                  <span><strong>Quality Moderation:</strong> Our system checks completion score and approves listing.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">3</span>
                  <span><strong>Receive Verified Leads:</strong> Get direct WhatsApp inquiries from active buyers and tenants.</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Trust & Safety */}
      <section className="py-16 px-6 bg-card border-b border-border">
        <div className="max-w-[1400px] mx-auto text-center max-w-3xl">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-foreground mb-3">Trust, Safety & Moderation</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Property Square enforces strict quality review standards. Users can report suspicious or inaccurate listings at any time, which are immediately queued in our administrative review pipeline.
          </p>
        </div>
      </section>

      {/* 7. Contact & Action Callout */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary via-primary/90 to-primary text-white">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl lg:text-5xl font-serif font-bold tracking-tight">Ready to Find Your Ideal Property in Indore?</h2>
          <p className="text-white/80 text-base max-w-xl mx-auto">
            Browse verified listings or post your property free today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href="/search">
              <Button className="h-12 px-8 bg-white text-primary hover:bg-white/90 rounded-xl font-bold text-sm">
                Search Properties
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="h-12 px-8 border-2 border-white text-white hover:bg-white/10 bg-transparent rounded-xl font-bold text-sm">
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
