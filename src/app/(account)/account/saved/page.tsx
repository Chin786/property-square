import Image from 'next/image'
import Link from 'next/link'
import { MapPin, IndianRupee, Heart, Trash2, Building2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function SavedPropertiesPage() {
  const supabase = await createClient()

  // Fetch saved properties
  const { data: savedList } = await supabase
    .from('favorites')
    .select('*, properties(*, localities(name))')

  const saved = (savedList && savedList.length > 0) ? savedList : [
    {
      id: 'fav-1',
      title: '3 BHK Modern Luxury Apartment in Vijay Nagar',
      locality: 'Vijay Nagar',
      price: '85,00,000',
      area: 1650,
      bhk: 3,
      purpose: 'sale',
      image: '/hero-house.png',
      slug: '3-bhk-modern-apartment-vijay-nagar'
    },
    {
      id: 'fav-2',
      title: 'Luxury 4 BHK Villa on Bypass Road',
      locality: 'Bypass Road',
      price: '2,45,00,000',
      area: 3200,
      bhk: 4,
      purpose: 'sale',
      image: '/hero-house.png',
      slug: 'luxury-4-bhk-villa-bypass-road'
    }
  ]

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col md:flex-row">
      {/* Account Sidebar */}
      <aside className="w-full md:w-64 bg-card border-r border-border p-6 flex flex-col justify-between shrink-0">
        <div>
          <Link href="/" className="block mb-8">
            <h1 className="font-serif text-2xl font-bold text-primary">
              Property Square
            </h1>
          </Link>

          <nav className="space-y-1">
            <Link 
              href="/account/dashboard" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Building2 className="w-5 h-5 text-muted-foreground" />
              Overview
            </Link>
            <Link 
              href="/account/saved" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-medium text-sm"
            >
              <Heart className="w-5 h-5" />
              Saved Properties
            </Link>
            <Link 
              href="/account/inquiries" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Building2 className="w-5 h-5 text-muted-foreground" />
              My Enquiries
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Saved Properties</h2>
            <p className="text-muted-foreground mt-1">Your shortlisted homes and saved property listings.</p>
          </div>
        </div>

        {/* Saved Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {saved.map((item: any) => (
            <div key={item.id} className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
              <div className="aspect-[16/10] relative bg-muted">
                <Image 
                  src={item.image || '/hero-house.png'} 
                  alt={item.title || item.properties?.title} 
                  fill 
                  className="object-cover" 
                />
                <button className="absolute top-3 right-3 bg-white/90 p-2 rounded-full text-rose-600 hover:bg-white transition-colors shadow-sm">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-1">
                    {item.title || item.properties?.title}
                  </h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mb-4">
                    <MapPin className="w-3.5 h-3.5 text-primary" /> 
                    {item.locality || item.properties?.localities?.name || 'Indore'}
                  </p>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between">
                  <div>
                    <div className="text-xl font-bold text-foreground">₹ {item.price || item.properties?.price}</div>
                    <div className="text-xs text-muted-foreground">
                      {item.bhk || item.properties?.bedrooms} BHK • {item.area || item.properties?.area} sqft
                    </div>
                  </div>
                  <Link href={`/property/${item.slug || item.properties?.id || 'demo-1'}`}>
                    <Button size="sm" className="bg-primary text-white hover:bg-primary/90">
                      View Property
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
