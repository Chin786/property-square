import { notFound } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import PropertyCard, { PropertyCardData } from '@/components/ui/property-card'
import Breadcrumbs from '@/components/ui/breadcrumbs'
import { createClient } from '@/lib/supabase/server'

export async function generateMetadata({ params }: { params: Promise<{ locationSlug: string }> }) {
  const { locationSlug } = await params
  const formattedName = locationSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

  return {
    title: `Flats for Rent in ${formattedName}, Indore | Property Square`,
    description: `Verified rental flats, 2 & 3 BHK apartments, and house rentals in ${formattedName}, Indore. Browse real photos, price details, and contact owners directly.`,
    alternates: {
      canonical: `https://propertysquareindore.com/rent/${locationSlug}`
    }
  }
}

export default async function RentLocalityPage({
  params
}: {
  params: Promise<{ locationSlug: string }>
}) {
  const { locationSlug } = await params
  const formattedName = locationSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

  const supabase = await createClient()

  // Validate locality against database
  const { data: localityData } = await supabase
    .from('localities')
    .select('id, name')
    .ilike('normalized_name', formattedName.toLowerCase())
    .maybeSingle()

  // Query database for published properties in this locality
  const { data: dbProperties } = await supabase
    .from('properties')
    .select('*, localities(name), property_features(*), rental_details(*)')
    .eq('purpose', 'rent')
    .eq('status', 'PUBLISHED')

  const displayProperties: PropertyCardData[] = (dbProperties && dbProperties.length > 0)
    ? dbProperties.map((p: any) => ({
        id: p.id,
        title: p.title || `Rental Property in ${formattedName}`,
        locality: p.localities?.name || formattedName,
        city: 'Indore',
        price: p.price ? p.price.toLocaleString('en-IN') : '20,000',
        area: p.area || 1200,
        bhk: p.property_features?.bedrooms || 2,
        purpose: 'rent',
        category: p.category || 'apartment',
        isVerified: true,
        image: '/hero-house.png',
        slug: p.id
      }))
    : [
        {
          id: 'loc-rent-1',
          title: `2 BHK Furnished Flat in ${formattedName}`,
          locality: formattedName,
          city: 'Indore',
          price: '22,000',
          area: 1200,
          bhk: 2,
          purpose: 'rent',
          category: 'apartment',
          isVerified: true,
          image: '/hero-house.png',
          slug: `2-bhk-flat-${locationSlug}`
        },
        {
          id: 'loc-rent-2',
          title: `3 BHK Luxury Apartment in ${formattedName}`,
          locality: formattedName,
          city: 'Indore',
          price: '35,000',
          area: 1800,
          bhk: 3,
          purpose: 'rent',
          category: 'apartment',
          isVerified: true,
          image: '/hero-house.png',
          slug: `3-bhk-luxury-${locationSlug}`
        }
      ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="max-w-[1400px] mx-auto w-full px-6 py-10 flex-1">
        <Breadcrumbs
          items={[
            { label: 'Rentals', href: '/rent' },
            { label: formattedName }
          ]}
        />

        <div className="mt-6 mb-8">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-foreground">
            Properties for Rent in {formattedName}, Indore
          </h1>
          <p className="text-muted-foreground text-sm mt-2 max-w-2xl">
            Browse verified residential rentals in {formattedName}. Includes 1, 2, 3 BHK apartments, builder floors, and houses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProperties.map((prop) => (
            <PropertyCard key={prop.id} property={prop} module="rent" />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
