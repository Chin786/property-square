import Image from 'next/image'
import Link from 'next/link'
import { 
  MapPin, 
  IndianRupee, 
  Home, 
  ShieldCheck, 
  Phone, 
  Calendar, 
  MessageSquare, 
  Share2, 
  Heart,
  CheckCircle2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  // Demo fallback property data
  const property = {
    title: '3 BHK Modern Luxury Apartment in Vijay Nagar',
    locality: 'Vijay Nagar',
    city: 'Indore',
    price: '85,00,000',
    purpose: 'sale',
    category: 'Apartment',
    bhk: 3,
    area: 1650,
    furnishing: 'Semi-Furnished',
    facing: 'East',
    possession: 'Ready to Move',
    is_verified: true,
    description: 'Beautifully designed 3 BHK apartment located in the prime residential hub of Vijay Nagar, Indore. Features spacious balconies, modular kitchen, premium marble flooring, and 24/7 security backup. Close to top schools, hospitals, and shopping centers.',
    seller: {
      name: 'Ramesh Sharma',
      type: 'Owner',
      phone_masked: '+91 98******10'
    }
  }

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
              <Button variant="outline" className="border-border">
                Back to Search
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto w-full px-6 py-8 flex-1">
        {/* Title and Top Actions */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {property.is_verified && (
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> VERIFIED PROPERTY
                </span>
              )}
              <span className="bg-muted text-muted-foreground px-3 py-1 rounded-md text-xs font-medium uppercase">
                FOR {property.purpose}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">
              {property.title}
            </h1>
            <p className="text-muted-foreground flex items-center gap-1">
              <MapPin className="w-4 h-4 text-primary" /> {property.locality}, {property.city}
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 rounded-2xl overflow-hidden h-[400px]">
          <div className="md:col-span-2 relative h-full bg-muted">
            <Image
              src="/hero-house.png"
              alt="Property main view"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="grid grid-rows-2 gap-4 h-full hidden md:grid">
            <div className="relative h-full bg-muted">
              <Image src="/hero-house.png" alt="Property view 2" fill className="object-cover" />
            </div>
            <div className="relative h-full bg-muted">
              <Image src="/hero-house.png" alt="Property view 3" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* Details & Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Specs Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Fact Cards */}
            <div className="bg-card border border-border p-6 rounded-2xl grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <span className="text-xs text-muted-foreground block">Price</span>
                <span className="text-2xl font-bold text-foreground">₹ {property.price}</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Super Area</span>
                <span className="text-2xl font-bold text-foreground">{property.area} sqft</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Configuration</span>
                <span className="text-2xl font-bold text-foreground">{property.bhk} BHK</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Possession</span>
                <span className="text-lg font-bold text-foreground">{property.possession}</span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-card border border-border p-6 rounded-2xl">
              <h2 className="text-xl font-bold font-serif text-foreground mb-4">About Property</h2>
              <p className="text-muted-foreground leading-relaxed">{property.description}</p>
            </div>

            {/* Features */}
            <div className="bg-card border border-border p-6 rounded-2xl">
              <h2 className="text-xl font-bold font-serif text-foreground mb-4">Key Specifications</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="p-3 bg-muted/20 rounded-lg">
                  <span className="text-xs text-muted-foreground block">Furnishing</span>
                  <span className="font-semibold text-foreground text-sm">{property.furnishing}</span>
                </div>
                <div className="p-3 bg-muted/20 rounded-lg">
                  <span className="text-xs text-muted-foreground block">Facing</span>
                  <span className="font-semibold text-foreground text-sm">{property.facing}</span>
                </div>
                <div className="p-3 bg-muted/20 rounded-lg">
                  <span className="text-xs text-muted-foreground block">Property Type</span>
                  <span className="font-semibold text-foreground text-sm">{property.category}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Seller Lead Sidebar */}
          <div className="space-y-6">
            <div className="bg-card border border-border p-6 rounded-2xl shadow-sm sticky top-24">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-lg">
                  {property.seller.name[0]}
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{property.seller.name}</h3>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">
                    {property.seller.type}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 mb-6">
                <a
                  href={`https://wa.me/919876543210?text=Hi, I am interested in your property: ${property.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Contact via WhatsApp</span>
                </a>

                <Button variant="outline" className="w-full h-12 rounded-xl border-primary text-primary hover:bg-primary/5 font-medium flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{property.seller.phone_masked}</span>
                </Button>
              </div>

              {/* Send Direct Lead Form */}
              <form className="space-y-4 pt-4 border-t border-border">
                <h4 className="font-bold text-sm text-foreground">Send Enquiry to Seller</h4>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="w-full border border-border rounded-lg p-2.5 text-sm bg-background"
                />
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  required
                  className="w-full border border-border rounded-lg p-2.5 text-sm bg-background"
                />
                <textarea
                  placeholder="I am interested in this property. Please call me back."
                  rows={3}
                  className="w-full border border-border rounded-lg p-2.5 text-sm bg-background resize-none"
                />
                <Button className="w-full bg-primary text-white hover:bg-primary/90 h-11 rounded-lg">
                  Submit Enquiry
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
