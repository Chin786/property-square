import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Building2, ShieldCheck, Download, Calendar, CheckCircle2, Dumbbell, Waves, Zap, Car, ArrowUpRight } from 'lucide-react'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import Breadcrumbs from '@/components/ui/breadcrumbs'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export async function generateMetadata({ params }: { params: Promise<{ projectSlug: string }> }) {
  const { projectSlug } = await params

  return {
    title: `ApollDB Grand Square | New Project in Vijay Nagar, Indore`,
    description: `Explore 3 & 4 BHK luxury apartments at ApollDB Grand Square in Vijay Nagar, Indore. Floor plans, price list, RERA details and brochure download.`
  }
}

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ projectSlug: string }>
}) {
  const { projectSlug } = await params

  const supabase = await createClient()

  // Query database for project details
  const { data: proj } = await (supabase as any)
    .from('projects')
    .select('*, builders(*), localities(name, cities(name)), project_units(*)')
    .eq('slug', projectSlug)
    .maybeSingle()

  const project = {
    id: projectSlug,
    name: proj?.name || 'ApollDB Grand Square',
    builderName: proj?.builders?.name || 'ApollDB Developers',
    builderDescription: proj?.builders?.description || 'Premier real estate developer in Central India with over 20 completed townships and 15+ years of architectural excellence.',
    status: proj?.status || 'under_construction',
    reraNumber: proj?.rera_number || 'P-IND-24-3401',
    locality: proj?.localities?.name || 'Vijay Nagar',
    city: proj?.localities?.cities?.name || 'Indore',
    address: proj?.address || 'Main AB Road, Near Vijay Nagar Square, Indore M.P. 452010',
    possessionDate: proj?.possession_date ? new Date(proj.possession_date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : 'June 2027',
    description: proj?.description || 'ApollDB Grand Square represents the pinnacle of urban luxury living in Vijay Nagar, Indore. Designed by renowned international architects, the project features 3 & 4 BHK residences with expansive sky balconies, triple-height entrance lobbies, Olympic-length infinity pool, and state-of-the-art sports clubhouse.',
    totalTowers: proj?.total_towers || 4,
    totalUnits: proj?.total_units || 280,
    units: (proj?.project_units && proj.project_units.length > 0)
      ? proj.project_units.map((u: any) => ({
          id: u.id,
          type: u.unit_type,
          bhk: u.bhk,
          areaMin: u.area_min_sqft,
          areaMax: u.area_max_sqft,
          priceMin: (u.price_min / 100000).toFixed(1) + ' L',
          priceMax: (u.price_max / 100000).toFixed(1) + ' L'
        }))
      : [
          { id: 'u1', type: '3 BHK Executive', bhk: 3, areaMin: 1650, areaMax: 1850, priceMin: '85.0 L', priceMax: '98.0 L' },
          { id: 'u2', type: '4 BHK Luxury Suite', bhk: 4, areaMin: 2400, areaMax: 2650, priceMin: '1.45 Cr', priceMax: '1.65 Cr' },
          { id: 'u3', type: '4 BHK Sky Penthouse', bhk: 4, areaMin: 3200, areaMax: 3500, priceMin: '1.95 Cr', priceMax: '2.25 Cr' }
        ]
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="max-w-[1400px] mx-auto w-full px-6 py-8 flex-1">
        <Breadcrumbs
          items={[
            { label: 'New Projects', href: '/projects' },
            { label: project.name }
          ]}
        />

        {/* Hero Title & RERA Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 my-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> RERA REGISTERED PROJECT
              </span>
              <span className="bg-blue-600 text-white px-3 py-1 rounded-md text-xs font-bold uppercase">
                UNDER CONSTRUCTION
              </span>
            </div>

            <h1 className="text-3xl lg:text-5xl font-serif font-bold text-foreground mb-2">
              {project.name}
            </h1>

            <p className="text-muted-foreground text-sm flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-primary" /> By <span className="font-bold text-foreground">{project.builderName}</span>
              <span>•</span>
              <MapPin className="w-4 h-4 text-primary" /> {project.locality}, {project.city || 'Indore'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl h-11 px-6 font-bold text-xs gap-2 btn-depth">
              <Download className="w-4 h-4" />
              Download Brochure
            </Button>
          </div>
        </div>

        {/* Main Cover Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 rounded-2xl overflow-hidden h-[420px] depth-elevated">
          <div className="md:col-span-2 relative h-full bg-muted">
            <Image src="/hero-house.png" alt={project.name} fill className="object-cover" priority />
          </div>
          <div className="grid grid-rows-2 gap-4 h-full hidden md:grid">
            <div className="relative h-full bg-muted">
              <Image src="/hero-house.png" alt="Project Render 2" fill className="object-cover" />
            </div>
            <div className="relative h-full bg-muted">
              <Image src="/hero-house.png" alt="Project Render 3" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* Project Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            {/* Overview Fact Bar */}
            <div className="bg-card border border-border p-6 rounded-2xl depth-card grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <span className="text-xs text-muted-foreground block">RERA Number</span>
                <span className="text-sm font-bold text-primary">{project.reraNumber}</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Possession Target</span>
                <span className="text-base font-bold text-foreground">{project.possessionDate}</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Total Towers</span>
                <span className="text-base font-bold text-foreground">{project.totalTowers} High-rises</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Total Units</span>
                <span className="text-base font-bold text-foreground">{project.totalUnits} Residences</span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-card border border-border p-6 rounded-2xl depth-card">
              <h2 className="text-xl font-bold font-serif text-foreground mb-4">Project Overview</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
            </div>

            {/* Unit Configurations Table */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden depth-card">
              <div className="p-6 border-b border-border">
                <h2 className="text-xl font-bold font-serif text-foreground">Available Unit Configurations</h2>
                <p className="text-xs text-muted-foreground mt-1">Floor plans, area ranges, and pricing tiers</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted/30 border-b border-border text-muted-foreground uppercase text-[11px]">
                    <tr>
                      <th className="px-6 py-3.5 font-bold">Unit Type</th>
                      <th className="px-6 py-3.5 font-bold">BHK</th>
                      <th className="px-6 py-3.5 font-bold">Super Area</th>
                      <th className="px-6 py-3.5 font-bold">Price Range</th>
                      <th className="px-6 py-3.5 font-bold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-xs">
                    {project.units.map((unit: any) => (
                      <tr key={unit.id} className="hover:bg-muted/10">
                        <td className="px-6 py-4 font-bold text-foreground">{unit.type}</td>
                        <td className="px-6 py-4 text-muted-foreground">{unit.bhk} BHK</td>
                        <td className="px-6 py-4 text-muted-foreground">{unit.areaMin} - {unit.areaMax} sqft</td>
                        <td className="px-6 py-4 font-bold text-primary">₹ {unit.priceMin} - {unit.priceMax}</td>
                        <td className="px-6 py-4 text-right">
                          <Button size="sm" variant="outline" className="h-8 text-xs font-semibold rounded-lg">
                            Get Price Breakup
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Project Amenities Grid */}
            <div className="bg-card border border-border p-6 rounded-2xl depth-card">
              <h2 className="text-xl font-bold font-serif text-foreground mb-4">World-Class Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div className="p-3 bg-muted/20 rounded-xl border border-border flex items-center gap-3">
                  <Dumbbell className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-semibold text-foreground">Gymnasium</span>
                </div>
                <div className="p-3 bg-muted/20 rounded-xl border border-border flex items-center gap-3">
                  <Waves className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-semibold text-foreground">Infinity Pool</span>
                </div>
                <div className="p-3 bg-muted/20 rounded-xl border border-border flex items-center gap-3">
                  <Zap className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-semibold text-foreground">100% Power Backup</span>
                </div>
                <div className="p-3 bg-muted/20 rounded-xl border border-border flex items-center gap-3">
                  <Car className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-semibold text-foreground">3-Level Parking</span>
                </div>
              </div>
            </div>
          </div>

          {/* Builder Profile Sidebar */}
          <div className="space-y-6">
            <div className="bg-card border border-border p-6 rounded-2xl depth-elevated sticky top-24">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">Developed By</h3>
              <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                  {project.builderName[0]}
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-base">{project.builderName}</h4>
                  <span className="text-xs text-primary font-bold">RERA Partner</span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                {project.builderDescription}
              </p>

              <form className="space-y-3 pt-4 border-t border-border">
                <h4 className="font-bold text-xs text-foreground uppercase tracking-wider">Request Project Callback</h4>
                <input type="text" placeholder="Your Name" required className="w-full border border-border rounded-xl p-2.5 text-xs bg-background" />
                <input type="tel" placeholder="Mobile Number" required className="w-full border border-border rounded-xl p-2.5 text-xs bg-background" />
                <Button className="w-full bg-primary text-white hover:bg-primary/90 h-11 rounded-xl font-bold text-xs btn-depth">
                  Request Immediate Call
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
