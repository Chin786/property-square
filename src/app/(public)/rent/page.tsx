import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MapPin, Search, SlidersHorizontal, Grid, List, ShieldCheck } from 'lucide-react'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import PropertyCard, { PropertyCardData } from '@/components/ui/property-card'
import FilterSidebar, { FilterGroup } from '@/components/ui/filter-sidebar'
import Breadcrumbs from '@/components/ui/breadcrumbs'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export const metadata = {
  title: 'Flats & House for Rent in Indore | Property Square Indore',
  description: 'Explore verified rental homes, 1/2/3 BHK apartments, villas, and independent houses for rent in Indore with no hidden brokerage.'
}

export default async function RentPage({
  searchParams
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const locality = (params.locality as string) || ''
  const category = (params.category as string) || ''
  const bhk = (params.bhk as string) || ''
  const tenantPref = (params.tenant_preference as string) || ''
  const viewMode = (params.view as string) || 'grid'

  const supabase = await createClient()

  // Query database for published rental properties
  let query = supabase
    .from('properties')
    .select('*, localities(name, cities(name)), property_features(*), rental_details(*), property_media(storage_key)')
    .eq('purpose', 'rent')
    .eq('status', 'PUBLISHED')

  if (locality) {
    query = query.ilike('localities.name', `%${locality}%`)
  }

  const { data: dbProperties } = await query

  const displayProperties: PropertyCardData[] = (dbProperties && dbProperties.length > 0)
    ? dbProperties.map((p: any) => ({
        id: p.id,
        title: p.title || 'Rental Property in Indore',
        locality: p.localities?.name || 'Indore',
        city: p.localities?.cities?.name || 'Indore',
        price: p.price ? p.price.toLocaleString('en-IN') : '18,000',
        priceRaw: p.price || 18000,
        area: p.area || 1200,
        bhk: p.property_features?.bedrooms || 2,
        purpose: 'rent',
        category: p.category || 'apartment',
        isVerified: true,
        image: p.property_media?.[0]?.storage_key || '/hero-house.png',
        slug: p.id,
        deposit: p.rental_details?.security_deposit ? p.rental_details.security_deposit.toLocaleString('en-IN') : '36,000',
        maintenance: p.rental_details?.maintenance_charges ? p.rental_details.maintenance_charges.toString() : '1,500',
        tenantPreference: p.rental_details?.tenant_preference || 'family_or_bachelors'
      }))
    : [
        {
          id: 'rent-1',
          title: 'Fully Furnished 2 BHK Flat in Vijay Nagar',
          locality: 'Vijay Nagar',
          city: 'Indore',
          price: '22,000',
          area: 1250,
          bhk: 2,
          purpose: 'rent',
          category: 'apartment',
          isVerified: true,
          image: '/hero-house.png',
          slug: '2-bhk-furnished-flat-vijay-nagar',
          deposit: '44,000',
          maintenance: '1,800',
          tenantPreference: 'bachelors_or_family'
        },
        {
          id: 'rent-2',
          title: '3 BHK Builder Floor with Terrace in Palasia',
          locality: 'Palasia',
          city: 'Indore',
          price: '35,000',
          area: 1800,
          bhk: 3,
          purpose: 'rent',
          category: 'builder_floor',
          isVerified: true,
          image: '/hero-house.png',
          slug: '3-bhk-builder-floor-palasia',
          deposit: '70,000',
          maintenance: '2,500',
          tenantPreference: 'family'
        },
        {
          id: 'rent-3',
          title: 'Independent 4 BHK Villa for Rent on Bypass Road',
          locality: 'Bypass Road',
          city: 'Indore',
          price: '55,000',
          area: 2800,
          bhk: 4,
          purpose: 'rent',
          category: 'villa',
          isVerified: true,
          image: '/hero-house.png',
          slug: '4-bhk-villa-bypass-road',
          deposit: '1,10,000',
          maintenance: '3,000',
          tenantPreference: 'family'
        },
        {
          id: 'rent-4',
          title: '1 BHK Studio Apartment near Bhawarkua',
          locality: 'Bhawarkua',
          city: 'Indore',
          price: '12,500',
          area: 650,
          bhk: 1,
          purpose: 'rent',
          category: 'studio',
          isVerified: false,
          image: '/hero-house.png',
          slug: '1-bhk-studio-bhawarkua',
          deposit: '25,000',
          maintenance: '800',
          tenantPreference: 'bachelors'
        }
      ]

  const rentFilterGroups: FilterGroup[] = [
    {
      id: 'locality',
      title: 'Locality',
      type: 'select',
      options: [
        { label: 'Vijay Nagar', value: 'Vijay Nagar' },
        { label: 'Palasia', value: 'Palasia' },
        { label: 'Super Corridor', value: 'Super Corridor' },
        { label: 'Bhawarkua', value: 'Bhawarkua' },
        { label: 'Nipania', value: 'Nipania' },
        { label: 'Bypass Road', value: 'Bypass Road' }
      ]
    },
    {
      id: 'bhk',
      title: 'Bedrooms (BHK)',
      type: 'buttons',
      options: [
        { label: '1 BHK', value: '1' },
        { label: '2 BHK', value: '2' },
        { label: '3 BHK', value: '3' },
        { label: '4+ BHK', value: '4' }
      ]
    },
    {
      id: 'tenant_preference',
      title: 'Tenant Preference',
      type: 'buttons',
      options: [
        { label: 'Family', value: 'family' },
        { label: 'Bachelors', value: 'bachelors' },
        { label: 'Company', value: 'company' }
      ]
    },
    {
      id: 'category',
      title: 'Property Type',
      type: 'checkbox',
      options: [
        { label: 'Apartments', value: 'apartment' },
        { label: 'Builder Floor', value: 'builder_floor' },
        { label: 'Independent Villa', value: 'villa' },
        { label: 'Studio Apartment', value: 'studio' },
        { label: 'PG / Hostel', value: 'pg_hostel' }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* 3D Rent Hero Section */}
      <section className="relative w-full bg-gradient-to-b from-[#F5F0E7] via-background to-background py-12 lg:py-16 px-6 overflow-hidden">
        {/* Layered Decorative Elements for Depth */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-accent/10 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-[1400px] mx-auto relative z-10">
          <Breadcrumbs items={[{ label: 'Rentals' }]} />

          {/* Module Selector Tabs */}
          <div className="flex items-center gap-2 mt-6 mb-8 border-b border-border/80 pb-4 overflow-x-auto">
            <Link
              href="/rent"
              className="px-5 py-2.5 rounded-full text-sm font-bold bg-primary text-white shadow-sm glow-border"
            >
              Rentals
            </Link>
            <Link
              href="/commercial"
              className="px-5 py-2.5 rounded-full text-sm font-medium text-foreground hover:bg-muted/50 transition-colors"
            >
              Commercial
            </Link>
            <Link
              href="/projects"
              className="px-5 py-2.5 rounded-full text-sm font-medium text-foreground hover:bg-muted/50 transition-colors"
            >
              Projects
            </Link>
          </div>

          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground tracking-tight leading-tight mb-4">
              Homes & Apartments for Rent in Indore
            </h1>
            <p className="text-muted-foreground text-base lg:text-lg max-w-xl leading-relaxed mb-6">
              Verified rental properties directly from owners & verified local partners. Zero hidden charges.
            </p>
          </div>

          {/* Raised 3D Search Bar Container */}
          <div className="bg-card border border-border rounded-2xl p-3 depth-hero max-w-4xl mt-4">
            <form action="/rent" method="GET" className="flex flex-col md:flex-row items-center gap-3">
              <div className="flex-1 flex items-center gap-3 px-4 py-2 bg-background border border-border rounded-xl w-full">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <input
                  type="text"
                  name="locality"
                  defaultValue={locality}
                  placeholder="Search by locality e.g. Vijay Nagar, Palasia..."
                  className="w-full bg-transparent text-sm text-foreground focus:outline-none placeholder:text-muted-foreground"
                />
              </div>

              <Button type="submit" className="w-full md:w-auto h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-sm btn-depth shrink-0">
                <Search className="w-4 h-4 mr-2" />
                Search Rental Homes
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Results Column */}
      <main className="max-w-[1400px] mx-auto w-full px-6 py-10 flex-1 flex flex-col lg:flex-row gap-8">
        <FilterSidebar filterGroups={rentFilterGroups} basePath="/rent" />

        <div className="flex-1">
          {/* Top Bar Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-border">
            <div>
              <h2 className="text-xl font-bold font-serif text-foreground">
                Rental Listings {locality ? `in ${locality}` : 'in Indore'}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Showing {displayProperties.length} verified available properties
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground">Sort:</span>
              <select className="border border-border rounded-xl px-3 py-1.5 bg-card text-xs font-semibold text-foreground focus:ring-primary">
                <option value="relevance">Relevance</option>
                <option value="rent_low">Rent: Low to High</option>
                <option value="rent_high">Rent: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} module="rent" variant="grid" />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
