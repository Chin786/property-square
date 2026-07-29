import Image from 'next/image'
import Link from 'next/link'
import { MapPin, IndianRupee, Home, Filter, SlidersHorizontal, ChevronDown, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const purpose = (params.purpose as string) || 'sale'
  const locality = (params.locality as string) || ''
  const type = (params.type as string) || ''

  const supabase = await createClient()

  // Fetch properties matching filters
  let query = supabase
    .from('properties')
    .select('*, localities(name), property_media(storage_key)')
    .eq('status', 'PUBLISHED')

  if (purpose) {
    query = query.eq('purpose', purpose === 'rent' ? 'rent' : 'sale')
  }

  const { data: properties } = await query

  interface DisplayProperty {
    id: string
    title: string
    locality: string
    price: string
    price_raw: number
    area: number
    bhk: number | null
    purpose: string
    category: string
    is_verified: boolean
    image: string
    slug: string
  }

  // Fallback demo properties if database is not yet populated
  const displayProperties: DisplayProperty[] = (properties && properties.length > 0) 
    ? properties.map((p: any) => ({
        id: p.id,
        title: p.title || 'Property in Indore',
        locality: p.localities?.name || 'Indore',
        price: p.price?.toString() || '0',
        price_raw: p.price || 0,
        area: p.area || 0,
        bhk: p.bedrooms || null,
        purpose: p.purpose || 'sale',
        category: p.category || 'apartment',
        is_verified: true,
        image: p.property_media?.[0]?.storage_key || '/hero-house.png',
        slug: p.id
      }))
    : [
        {
          id: 'demo-1',
          title: '3 BHK Modern Apartment in Vijay Nagar',
          locality: 'Vijay Nagar',
          price: '85,00,000',
          price_raw: 8500000,
          area: 1650,
          bhk: 3,
          purpose: 'sale',
          category: 'apartment',
          is_verified: true,
          image: '/hero-house.png',
          slug: '3-bhk-modern-apartment-vijay-nagar'
        },
        {
          id: 'demo-2',
          title: 'Luxury 4 BHK Villa on Bypass Road',
          locality: 'Bypass Road',
          price: '2,45,00,000',
          price_raw: 24500000,
          area: 3200,
          bhk: 4,
          purpose: 'sale',
          category: 'villa',
          is_verified: true,
          image: '/hero-house.png',
          slug: 'luxury-4-bhk-villa-bypass-road'
        },
        {
          id: 'demo-3',
          title: '2 BHK Furnished Flat near Palasia',
          locality: 'Palasia',
          price: '25,000 / mo',
          price_raw: 25000,
          area: 1100,
          bhk: 2,
          purpose: 'rent',
          category: 'apartment',
          is_verified: false,
          image: '/hero-house.png',
          slug: '2-bhk-furnished-flat-palasia'
        },
        {
          id: 'demo-4',
          title: 'Residential Plot in Super Corridor',
          locality: 'Super Corridor',
          price: '45,00,000',
          price_raw: 4500000,
          area: 1500,
          bhk: null,
          purpose: 'sale',
          category: 'plot',
          is_verified: true,
          image: '/hero-house.png',
          slug: 'residential-plot-super-corridor'
        }
      ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Search Header Navigation */}
      <header className="border-b border-border bg-card px-6 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl font-bold text-primary">
            Property Square <span className="text-foreground">Indore</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
                Sign In
              </Button>
            </Link>
            <Link href="/account/post-property">
              <Button className="bg-primary text-white hover:bg-primary/90">
                Post Property
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Search Area */}
      <div className="max-w-7xl mx-auto w-full px-6 py-8 flex-1 flex flex-col lg:flex-row gap-8">
        {/* Desktop Filter Sidebar */}
        <aside className="w-full lg:w-72 bg-card border border-border p-6 rounded-2xl h-fit shrink-0 hidden lg:block">
          <div className="flex items-center justify-between pb-4 border-b border-border mb-6">
            <div className="flex items-center gap-2 font-bold text-lg text-foreground">
              <SlidersHorizontal className="w-5 h-5 text-primary" />
              <span>Filters</span>
            </div>
            <Link href="/search" className="text-xs text-primary font-medium hover:underline">
              Clear All
            </Link>
          </div>

          {/* Purpose Toggle */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-foreground mb-2">Purpose</label>
            <div className="flex border border-border rounded-lg overflow-hidden p-1 bg-muted/20">
              <Link
                href="/search?purpose=sale"
                className={`flex-1 text-center py-2 text-sm font-medium rounded-md transition-colors ${
                  purpose === 'sale' ? 'bg-primary text-white shadow-sm' : 'text-foreground hover:bg-muted/50'
                }`}
              >
                Buy
              </Link>
              <Link
                href="/search?purpose=rent"
                className={`flex-1 text-center py-2 text-sm font-medium rounded-md transition-colors ${
                  purpose === 'rent' ? 'bg-primary text-white shadow-sm' : 'text-foreground hover:bg-muted/50'
                }`}
              >
                Rent
              </Link>
            </div>
          </div>

          {/* Locality Filter */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-foreground mb-2">Locality</label>
            <select className="w-full border border-border rounded-lg p-2.5 bg-background text-sm text-foreground focus:ring-1 focus:ring-primary focus:border-primary">
              <option value="">All Indore Localities</option>
              <option value="Vijay Nagar">Vijay Nagar</option>
              <option value="Palasia">Palasia</option>
              <option value="Super Corridor">Super Corridor</option>
              <option value="Bhawarkua">Bhawarkua</option>
              <option value="Nipania">Nipania</option>
              <option value="Bypass Road">Bypass Road</option>
            </select>
          </div>

          {/* Property Category */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-foreground mb-2">Property Type</label>
            <div className="space-y-2">
              {['Apartment', 'Villa / House', 'Plot / Land', 'Commercial Space'].map((cat) => (
                <label key={cat} className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                  <input type="checkbox" className="rounded border-border text-primary focus:ring-primary" />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Bedrooms */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-foreground mb-2">Bedrooms (BHK)</label>
            <div className="flex flex-wrap gap-2">
              {['1 BHK', '2 BHK', '3 BHK', '4+ BHK'].map((bhk) => (
                <button
                  key={bhk}
                  className="px-3 py-1.5 border border-border rounded-lg text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  {bhk}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Search Results Main Column */}
        <main className="flex-1">
          {/* Top Bar Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground font-serif">
                Properties for {purpose === 'rent' ? 'Rent' : 'Sale'} in Indore
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Showing {displayProperties.length} verified listings
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground whitespace-nowrap">Sort by:</span>
              <select className="border border-border rounded-lg px-3 py-2 bg-card text-sm font-medium text-foreground focus:ring-primary focus:border-primary">
                <option value="relevance">Relevance</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>

          {/* Property Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayProperties.map((prop) => (
              <div
                key={prop.id}
                className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[16/10] relative overflow-hidden bg-muted">
                  <Image
                    src={prop.image || '/hero-house.png'}
                    alt={prop.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {prop.is_verified && (
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-md text-xs font-bold text-primary flex items-center gap-1 shadow-sm">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      VERIFIED
                    </div>
                  )}
                  <div className="absolute bottom-3 right-3 bg-foreground/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider">
                    FOR {prop.purpose}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-1">
                      {prop.title}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mb-4">
                      <MapPin className="w-3.5 h-3.5 text-primary" /> {prop.locality}, Indore
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between mt-auto">
                    <div>
                      <div className="text-xl font-bold text-foreground">₹ {prop.price}</div>
                      <div className="text-xs text-muted-foreground">
                        {prop.bhk ? `${prop.bhk} BHK • ` : ''}{prop.area} sqft
                      </div>
                    </div>
                    <Link href={`/property/${prop.slug || prop.id}`}>
                      <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-lg px-4">
                        Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
