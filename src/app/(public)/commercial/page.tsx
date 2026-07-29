import Link from 'next/link'
import { MapPin, Search, Building2, ShieldCheck, Briefcase } from 'lucide-react'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import PropertyCard, { PropertyCardData } from '@/components/ui/property-card'
import FilterSidebar, { FilterGroup } from '@/components/ui/filter-sidebar'
import Breadcrumbs from '@/components/ui/breadcrumbs'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export const metadata = {
  title: 'Commercial Properties in Indore | Office Space, Shops & Showrooms | Property Square',
  description: 'Find commercial office space, retail shops, showrooms, warehouses, and industrial land for buy, rent or lease in Indore.'
}

export default async function CommercialPage({
  searchParams
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const locality = (params.locality as string) || ''
  const category = (params.category as string) || ''
  const purpose = (params.purpose as string) || 'rent'

  const supabase = await createClient()

  // Query database for published commercial properties
  const { data: dbProperties } = await supabase
    .from('properties')
    .select('*, localities(name, cities(name)), commercial_details(*)')
    .eq('status', 'PUBLISHED')
    .in('category', ['office', 'shop', 'showroom', 'warehouse', 'land', 'co_working', 'industrial_building', 'factory', 'business_centre'] as any)

  const displayProperties: PropertyCardData[] = (dbProperties && dbProperties.length > 0)
    ? dbProperties.map((p: any) => ({
        id: p.id,
        title: p.title || 'Commercial Property in Indore',
        locality: p.localities?.name || 'Indore',
        city: p.localities?.cities?.name || 'Indore',
        price: p.price ? p.price.toLocaleString('en-IN') : '1,20,000',
        priceRaw: p.price || 120000,
        area: p.area || 2400,
        purpose: p.purpose || 'rent',
        category: p.category || 'office',
        isVerified: true,
        image: '/hero-house.png',
        slug: p.id,
        pricePerSqft: (p.price && p.area) ? (p.price / p.area).toFixed(0) : '50',
        suitableFor: p.commercial_details?.suitable_for_business || ['IT Office', 'Corporate Headquarter', 'Bank']
      }))
    : [
        {
          id: 'comm-1',
          title: 'Prime Grade-A Office Space on AB Road',
          locality: 'Palasia',
          city: 'Indore',
          price: '1,25,000',
          area: 2500,
          purpose: 'rent',
          category: 'office',
          isVerified: true,
          image: '/hero-house.png',
          slug: 'prime-office-ab-road-palasia',
          pricePerSqft: '50',
          suitableFor: ['IT Office', 'Corporate Headquarter', 'Consultancy']
        },
        {
          id: 'comm-2',
          title: 'Ground Floor Retail Showroom near Vijay Nagar Square',
          locality: 'Vijay Nagar',
          city: 'Indore',
          price: '2,80,000',
          area: 1800,
          purpose: 'rent',
          category: 'showroom',
          isVerified: true,
          image: '/hero-house.png',
          slug: 'ground-floor-showroom-vijay-nagar',
          pricePerSqft: '155',
          suitableFor: ['Fashion Brand', 'Electronics Showroom', 'Bank Branch']
        },
        {
          id: 'comm-3',
          title: 'Co-Working Desk & Office Floors on Super Corridor',
          locality: 'Super Corridor',
          city: 'Indore',
          price: '65,00,000',
          area: 1200,
          purpose: 'sale',
          category: 'co_working',
          isVerified: true,
          image: '/hero-house.png',
          slug: 'coworking-office-super-corridor',
          pricePerSqft: '5416',
          suitableFor: ['Startups', 'Tech Companies', 'BPO']
        },
        {
          id: 'comm-4',
          title: 'Industrial Warehouse & Logistics Space on Bypass',
          locality: 'Bypass Road',
          city: 'Indore',
          price: '1,80,000',
          area: 10000,
          purpose: 'lease',
          category: 'warehouse',
          isVerified: false,
          image: '/hero-house.png',
          slug: 'warehouse-logistics-bypass-road',
          pricePerSqft: '18',
          suitableFor: ['E-commerce Hub', 'FMCG Warehouse', 'Cold Storage']
        }
      ]

  const commercialFilterGroups: FilterGroup[] = [
    {
      id: 'purpose',
      title: 'Transaction Type',
      type: 'buttons',
      options: [
        { label: 'For Rent', value: 'rent' },
        { label: 'For Sale', value: 'sale' },
        { label: 'For Lease', value: 'lease' }
      ]
    },
    {
      id: 'category',
      title: 'Commercial Type',
      type: 'checkbox',
      options: [
        { label: 'Commercial Office', value: 'office' },
        { label: 'Retail Shop / Showroom', value: 'showroom' },
        { label: 'Co-Working Space', value: 'co_working' },
        { label: 'Warehouse & Godown', value: 'warehouse' },
        { label: 'Industrial Building', value: 'industrial_building' },
        { label: 'Commercial Land', value: 'commercial_land' }
      ]
    },
    {
      id: 'locality',
      title: 'Locality',
      type: 'select',
      options: [
        { label: 'Vijay Nagar', value: 'Vijay Nagar' },
        { label: 'Palasia', value: 'Palasia' },
        { label: 'Super Corridor', value: 'Super Corridor' },
        { label: 'Bhawarkua', value: 'Bhawarkua' },
        { label: 'Bypass Road', value: 'Bypass Road' }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Professional Dark 3D Commercial Hero */}
      <section className="relative w-full bg-[#1A1E1B] text-[#E5E0D5] py-14 lg:py-18 px-6 overflow-hidden border-b border-[#2D342E]">
        <div className="absolute inset-0 bg-[radial-gradient(#0E4A3B_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

        <div className="max-w-[1400px] mx-auto relative z-10">
          <Breadcrumbs items={[{ label: 'Commercial' }]} />

          <div className="flex items-center gap-2 mt-6 mb-8 border-b border-[#2D342E] pb-4 overflow-x-auto">
            <Link href="/rent" className="px-5 py-2.5 rounded-full text-sm font-medium text-[#A0A8A2] hover:text-white transition-colors">
              Rentals
            </Link>
            <Link href="/commercial" className="px-5 py-2.5 rounded-full text-sm font-bold bg-[#0E4A3B] text-white shadow-sm glow-border">
              Commercial
            </Link>
            <Link href="/projects" className="px-5 py-2.5 rounded-full text-sm font-medium text-[#A0A8A2] hover:text-white transition-colors">
              Projects
            </Link>
          </div>

          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-[#F5F0E7] tracking-tight leading-tight mb-4">
              Commercial Office & Retail Spaces in Indore
            </h1>
            <p className="text-[#A0A8A2] text-base lg:text-lg max-w-xl leading-relaxed mb-6">
              Find prime corporate offices, showrooms, co-working spaces, and warehouses in Indore's top business hubs.
            </p>
          </div>

          {/* Elevated 3D Search Container */}
          <div className="bg-[#232924] border border-[#2D342E] rounded-2xl p-3 depth-hero max-w-4xl mt-4">
            <form action="/commercial" method="GET" className="flex flex-col md:flex-row items-center gap-3">
              <div className="flex-1 flex items-center gap-3 px-4 py-2 bg-[#1A1E1B] border border-[#2D342E] rounded-xl w-full">
                <Briefcase className="w-5 h-5 text-[#B69A63] shrink-0" />
                <input
                  type="text"
                  name="locality"
                  defaultValue={locality}
                  placeholder="Search by area e.g. AB Road, Palasia, Super Corridor..."
                  className="w-full bg-transparent text-sm text-[#F5F0E7] focus:outline-none placeholder:text-[#7A837C]"
                />
              </div>

              <Button type="submit" className="w-full md:w-auto h-12 px-8 bg-[#0E4A3B] hover:bg-[#0E4A3B]/90 text-white rounded-xl font-bold text-sm btn-depth shrink-0">
                <Search className="w-4 h-4 mr-2" />
                Find Commercial Space
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Results Container */}
      <main className="max-w-[1400px] mx-auto w-full px-6 py-10 flex-1 flex flex-col lg:flex-row gap-8">
        <FilterSidebar filterGroups={commercialFilterGroups} basePath="/commercial" />

        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-border">
            <div>
              <h2 className="text-xl font-bold font-serif text-foreground">
                Commercial Properties {locality ? `in ${locality}` : 'in Indore'}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Showing {displayProperties.length} commercial spaces
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground">Sort:</span>
              <select className="border border-border rounded-xl px-3 py-1.5 bg-card text-xs font-semibold text-foreground focus:ring-primary">
                <option value="relevance">Relevance</option>
                <option value="price_low">Price: Low to High</option>
                <option value="area_high">Area: High to Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} module="commercial" variant="grid" />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
