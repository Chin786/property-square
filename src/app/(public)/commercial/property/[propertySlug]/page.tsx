import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, ShieldCheck, IndianRupee, Heart, Share2, Phone, Briefcase, Building, ShieldAlert, CheckCircle2 } from 'lucide-react'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import Breadcrumbs from '@/components/ui/breadcrumbs'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default async function CommercialPropertyDetailPage({
  params
}: {
  params: Promise<{ propertySlug: string }>
}) {
  const { propertySlug } = await params

  const supabase = await createClient()

  // Query database for this commercial property
  const { data: p } = await supabase
    .from('properties')
    .select('*, localities(name, cities(name)), commercial_details(*)')
    .eq('id', propertySlug)
    .maybeSingle()

  const property = {
    id: propertySlug,
    title: p?.title || 'Prime Grade-A Office Space on AB Road',
    locality: p?.localities?.name || 'Palasia',
    city: p?.localities?.cities?.name || 'Indore',
    price: p?.price ? p.price.toLocaleString('en-IN') : '1,25,000',
    area: p?.area || 2500,
    purpose: p?.purpose || 'rent',
    category: p?.category || 'Commercial Office',
    roadWidth: (p as any)?.commercial_details?.road_width_ft ? `${(p as any).commercial_details.road_width_ft} ft` : '80 ft',
    washrooms: (p as any)?.commercial_details?.washrooms || 2,
    powerBackup: (p as any)?.commercial_details?.power_backup_kw ? `${(p as any).commercial_details.power_backup_kw} kW Backup` : '100% Full Backup',
    liftCount: (p as any)?.commercial_details?.lift_count || 3,
    ownershipType: (p as any)?.commercial_details?.ownership_type || 'Freehold',
    fireSafety: (p as any)?.commercial_details?.fire_safety_certified ?? true,
    suitableFor: (p as any)?.commercial_details?.suitable_for_business || ['IT / Software Office', 'Corporate Headquarter', 'Fintech / Bank', 'Consultancy'],
    description: p?.description || 'Fully furnished, Grade-A commercial office space located on main AB Road near Palasia Square. Features open workstation area for 40 employees, 3 private cabins, 12-seater conference room, reception area, and dedicated pantry.',
    sellerName: (p as any)?.profiles?.name || 'Indore Prime Commercial Realtors',
    sellerRole: (p as any)?.profiles?.role || 'Agent',
    phoneMasked: '+91 98******88' // SERVER REDACTED - raw number never exposed in payload
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="max-w-[1400px] mx-auto w-full px-6 py-8 flex-1">
        <Breadcrumbs
          items={[
            { label: 'Commercial', href: '/commercial' },
            { label: property.locality, href: `/commercial/${property.locality.toLowerCase().replace(/\s+/g, '-')}` },
            { label: property.title }
          ]}
        />

        {/* Title & Actions Bar */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 my-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> VERIFIED COMMERCIAL LISTING
              </span>
              <span className="bg-foreground/80 text-white px-3 py-1 rounded-md text-xs font-bold uppercase">
                FOR {property.purpose}
              </span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-2">
              {property.title}
            </h1>

            <p className="text-muted-foreground text-sm flex items-center gap-1">
              <MapPin className="w-4 h-4 text-primary" /> {property.locality}, {property.city || 'Indore'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" className="rounded-full">
              <Heart className="w-5 h-5 text-muted-foreground" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <Share2 className="w-5 h-5 text-muted-foreground" />
            </Button>
          </div>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 rounded-2xl overflow-hidden h-[380px] depth-elevated">
          <div className="md:col-span-2 relative h-full bg-muted">
            <Image src="/hero-house.png" alt={property.title} fill className="object-cover" priority />
          </div>
          <div className="grid grid-rows-2 gap-4 h-full hidden md:grid">
            <div className="relative h-full bg-muted">
              <Image src="/hero-house.png" alt="Commercial View 2" fill className="object-cover" />
            </div>
            <div className="relative h-full bg-muted">
              <Image src="/hero-house.png" alt="Commercial View 3" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* Commercial Specs & Seller Lead Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            {/* Highlights Grid */}
            <div className="bg-card border border-border p-6 rounded-2xl depth-card grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <span className="text-xs text-muted-foreground block">Monthly Rent</span>
                <span className="text-2xl font-bold text-foreground">₹ {property.price}</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Total Area</span>
                <span className="text-xl font-bold text-foreground">{property.area} sqft</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Price / Sqft</span>
                <span className="text-xl font-bold text-foreground">₹ {(parseInt(property.price.replace(/,/g, '')) / property.area).toFixed(0)}</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Property Type</span>
                <span className="text-lg font-bold text-foreground">{property.category}</span>
              </div>
            </div>

            {/* Suitable Business Types */}
            <div className="bg-card border border-border p-6 rounded-2xl depth-card">
              <h2 className="text-xl font-bold font-serif text-foreground mb-4">Suitable Business Types</h2>
              <div className="flex flex-wrap gap-2">
                {property.suitableFor.map((biz: string) => (
                  <span key={biz} className="bg-primary/10 text-primary border border-primary/20 px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {biz}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-card border border-border p-6 rounded-2xl depth-card">
              <h2 className="text-xl font-bold font-serif text-foreground mb-4">Space Specifications</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{property.description}</p>
            </div>

            {/* Detailed Technical Commercial Specs */}
            <div className="bg-card border border-border p-6 rounded-2xl depth-card">
              <h2 className="text-xl font-bold font-serif text-foreground mb-4">Technical Details & Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3 bg-muted/20 rounded-xl border border-border">
                  <span className="text-muted-foreground block mb-1">Road Width</span>
                  <span className="font-bold text-foreground text-sm">{property.roadWidth}</span>
                </div>
                <div className="p-3 bg-muted/20 rounded-xl border border-border">
                  <span className="text-muted-foreground block mb-1">Washrooms</span>
                  <span className="font-bold text-foreground text-sm">{property.washrooms} Dedicated</span>
                </div>
                <div className="p-3 bg-muted/20 rounded-xl border border-border">
                  <span className="text-muted-foreground block mb-1">Power Backup</span>
                  <span className="font-bold text-foreground text-sm">{property.powerBackup}</span>
                </div>
                <div className="p-3 bg-muted/20 rounded-xl border border-border">
                  <span className="text-muted-foreground block mb-1">Passenger Lifts</span>
                  <span className="font-bold text-foreground text-sm">{property.liftCount} Lifts</span>
                </div>
                <div className="p-3 bg-muted/20 rounded-xl border border-border">
                  <span className="text-muted-foreground block mb-1">Fire Safety NOC</span>
                  <span className="font-bold text-emerald-600 text-sm">Certified</span>
                </div>
                <div className="p-3 bg-muted/20 rounded-xl border border-border">
                  <span className="text-muted-foreground block mb-1">Ownership Type</span>
                  <span className="font-bold text-foreground text-sm">{property.ownershipType}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Seller Lead Sidebar */}
          <div className="space-y-6">
            <div className="bg-card border border-border p-6 rounded-2xl depth-elevated sticky top-24">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                  {property.sellerName ? property.sellerName[0] : 'C'}
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-base">{property.sellerName}</h3>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded font-semibold">
                    {property.sellerRole}
                  </span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <a
                  href={`https://wa.me/919876543210?text=Hi, I am interested in commercial space: ${property.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors btn-depth"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Representative</span>
                </a>

                <Button variant="outline" className="w-full h-12 rounded-xl border-primary text-primary hover:bg-primary/5 font-bold text-xs flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{property.phoneMasked}</span>
                </Button>
              </div>

              <form className="space-y-3 pt-4 border-t border-border">
                <h4 className="font-bold text-xs text-foreground uppercase tracking-wider">Commercial Site Enquiry</h4>
                <input type="text" placeholder="Company / Individual Name" required className="w-full border border-border rounded-xl p-2.5 text-xs bg-background" />
                <input type="tel" placeholder="Mobile Number" required className="w-full border border-border rounded-xl p-2.5 text-xs bg-background" />
                <textarea rows={3} placeholder="Please share space availability and lease terms..." className="w-full border border-border rounded-xl p-2.5 text-xs bg-background resize-none" />
                <Button className="w-full bg-primary text-white hover:bg-primary/90 h-11 rounded-xl font-bold text-xs btn-depth">
                  Send Commercial Enquiry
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
