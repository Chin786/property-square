import Image from 'next/image'
import Link from 'next/link'
import { MapPin, IndianRupee, Building2, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Footer from '@/components/layout/footer'

export default function IndoreRealEstatePage() {
  const localities = [
    { name: 'Vijay Nagar', desc: 'Commercial & residential hub of Indore with top malls and IT parks.', price: '₹ 5,500 - 8,500 / sqft' },
    { name: 'Palasia', desc: 'Premium central Indore location known for upscale apartments & dining.', price: '₹ 7,000 - 11,000 / sqft' },
    { name: 'Super Corridor', desc: 'Fastest developing corridor near TCS/Infosys IT SEZ and Airport.', price: '₹ 3,200 - 5,500 / sqft' },
    { name: 'Bypass Road', desc: 'Luxury township developments, villas, and green residential spaces.', price: '₹ 4,500 - 7,500 / sqft' },
    { name: 'Bhawarkua', desc: 'Education hub near DAVV University with high rental demand.', price: '₹ 4,000 - 6,500 / sqft' },
    { name: 'Nipania', desc: 'Modern high-rise residential zone close to Vijay Nagar.', price: '₹ 4,800 - 7,200 / sqft' },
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
                Explore Listings
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-primary/5 py-16 px-6 border-b border-border">
        <div className="max-w-7xl mx-auto text-center">
          <span className="bg-primary/10 text-primary font-bold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-4 inline-block">
            City Real Estate Guide
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Indore Real Estate Overview & Properties
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Discover verified homes, plots, and commercial investments in India’s cleanest city. Explore top localities, price trends, and upcoming infrastructure projects.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto w-full px-6 py-16 space-y-16 flex-1">
        {/* Top Localities Grid */}
        <div>
          <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Top Residential Localities in Indore</h2>
          <p className="text-muted-foreground mb-8">Compare average property prices and locality benefits across Indore.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {localities.map((loc) => (
              <div key={loc.name} className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-xl text-foreground font-serif">{loc.name}</h3>
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{loc.desc}</p>
                </div>
                <div className="pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary">{loc.price}</span>
                  <Link href={`/search?locality=${encodeURIComponent(loc.name)}`} className="text-xs font-bold text-foreground hover:text-primary flex items-center gap-1">
                    Explore <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Budget Bands */}
        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Browse Indore Properties by Budget</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/search?max_price=5000000" className="p-6 border border-border rounded-xl hover:border-primary transition-colors text-center group bg-muted/20">
              <h3 className="font-bold text-lg text-foreground group-hover:text-primary mb-1">Under ₹ 50 Lakhs</h3>
              <p className="text-xs text-muted-foreground">Affordable 2 BHK Flats & Plots</p>
            </Link>
            <Link href="/search?min_price=5000000&max_price=10000000" className="p-6 border border-border rounded-xl hover:border-primary transition-colors text-center group bg-muted/20">
              <h3 className="font-bold text-lg text-foreground group-hover:text-primary mb-1">₹ 50 Lakhs - ₹ 1 Crore</h3>
              <p className="text-xs text-muted-foreground">Premium 3 BHK Apartments</p>
            </Link>
            <Link href="/search?min_price=10000000" className="p-6 border border-border rounded-xl hover:border-primary transition-colors text-center group bg-muted/20">
              <h3 className="font-bold text-lg text-foreground group-hover:text-primary mb-1">Above ₹ 1 Crore</h3>
              <p className="text-xs text-muted-foreground">Luxury Villas & Independent Houses</p>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
