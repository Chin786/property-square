import Image from 'next/image'
import Link from 'next/link'
import { MapPin, IndianRupee, Home, ShieldCheck, ChevronRight, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Footer from '@/components/layout/footer'

export default async function LocalityPage({
  params,
}: {
  params: Promise<{ locality: string }>
}) {
  const { locality } = await params
  
  // Format slug to readable title (e.g., "vijay-nagar" -> "Vijay Nagar")
  const localityName = locality
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  const demoListings = [
    {
      id: 'loc-1',
      title: `3 BHK Luxury Apartment in ${localityName}`,
      price: '85,00,000',
      area: 1650,
      bhk: 3,
      purpose: 'sale',
      category: 'apartment',
      is_verified: true,
      image: '/hero-house.png',
      slug: `3-bhk-apartment-${locality}`
    },
    {
      id: 'loc-2',
      title: `Residential Villa in ${localityName}`,
      price: '1,95,00,000',
      area: 2800,
      bhk: 4,
      purpose: 'sale',
      category: 'villa',
      is_verified: true,
      image: '/hero-house.png',
      slug: `villa-${locality}`
    }
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card px-6 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl font-bold text-primary">
            Property Square <span className="text-foreground">Indore</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/search">
              <Button className="bg-primary text-white hover:bg-primary/90">
                Search All Properties
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-primary/5 py-14 px-6 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-3">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/indore-real-estate" className="hover:text-primary">Indore</Link>
            <span>/</span>
            <span className="text-primary font-bold">{localityName}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">
            Properties for Sale & Rent in {localityName}, Indore
          </h1>
          <p className="text-muted-foreground max-w-2xl text-base">
            Explore verified residential apartments, independent houses, plots, and commercial spaces available in {localityName}.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto w-full px-6 py-12 flex-1 space-y-12">
        {/* Locality Listings */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-serif font-bold text-foreground">Featured Properties in {localityName}</h2>
            <Link href={`/search?locality=${encodeURIComponent(localityName)}`} className="text-sm font-bold text-primary hover:underline">
              View All {localityName} Listings &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {demoListings.map((prop) => (
              <div key={prop.id} className="rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg transition-all flex flex-col">
                <div className="aspect-[16/10] relative bg-muted">
                  <Image src={prop.image} alt={prop.title} fill className="object-cover" />
                  <div className="absolute top-3 left-3 bg-white/95 px-3 py-1 rounded-md text-xs font-bold text-primary flex items-center gap-1 shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5" /> VERIFIED
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-1">{prop.title}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mb-4">
                      <MapPin className="w-3.5 h-3.5 text-primary" /> {localityName}, Indore
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <div>
                      <div className="text-xl font-bold text-foreground">₹ {prop.price}</div>
                      <div className="text-xs text-muted-foreground">{prop.bhk} BHK • {prop.area} sqft</div>
                    </div>
                    <Link href={`/property/${prop.slug}`}>
                      <Button size="sm" className="bg-primary text-white hover:bg-primary/90">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Locality Insights Banner */}
        <div className="bg-card border border-border p-8 rounded-2xl">
          <h3 className="text-xl font-serif font-bold text-foreground mb-3">Why Invest in {localityName}?</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-muted-foreground">
            <li className="p-4 bg-muted/20 rounded-xl border border-border">
              <strong className="block text-foreground mb-1">Prime Connectivity</strong>
              Excellent road networks and public transit links across Indore.
            </li>
            <li className="p-4 bg-muted/20 rounded-xl border border-border">
              <strong className="block text-foreground mb-1">Top Amenities</strong>
              Proximity to leading schools, multi-specialty hospitals, and commercial centers.
            </li>
            <li className="p-4 bg-muted/20 rounded-xl border border-border">
              <strong className="block text-foreground mb-1">High Appreciation</strong>
              Consistent property value growth and strong rental yields.
            </li>
          </ul>
        </div>
      </main>

      <Footer />
    </div>
  )
}
