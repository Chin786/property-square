import { notFound } from 'next/navigation'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import PropertyCard, { PropertyCardData } from '@/components/ui/property-card'
import Breadcrumbs from '@/components/ui/breadcrumbs'
import { createClient } from '@/lib/supabase/server'

export async function generateMetadata({ params }: { params: Promise<{ locationSlug: string }> }) {
  const { locationSlug } = await params
  const formattedName = locationSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

  return {
    title: `Commercial Office Space & Shops in ${formattedName}, Indore | Property Square`,
    description: `Browse commercial spaces for rent, sale or lease in ${formattedName}, Indore. Prime offices, showrooms, IT floors, and warehouses.`,
    alternates: {
      canonical: `https://propertysquareindore.com/commercial/${locationSlug}`
    }
  }
}

export default async function CommercialLocalityPage({
  params
}: {
  params: Promise<{ locationSlug: string }>
}) {
  const { locationSlug } = await params
  const formattedName = locationSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

  const supabase = await createClient()

  // Query database for commercial properties in this locality
  const { data: dbProperties } = await supabase
    .from('properties')
    .select('*, localities(name), commercial_details(*)')
    .eq('status', 'PUBLISHED')
    .in('category', ['office', 'shop', 'showroom', 'warehouse', 'land', 'co_working', 'industrial_building'] as any)

  const displayProperties: PropertyCardData[] = (dbProperties && dbProperties.length > 0)
    ? dbProperties.map((p: any) => ({
        id: p.id,
        title: p.title || `Commercial Space in ${formattedName}`,
        locality: p.localities?.name || formattedName,
        city: 'Indore',
        price: p.price ? p.price.toLocaleString('en-IN') : '1,25,000',
        area: p.area || 2500,
        purpose: 'rent',
        category: p.category || 'office',
        isVerified: true,
        image: '/hero-house.png',
        slug: p.id
      }))
    : [
        {
          id: 'comm-loc-1',
          title: `Prime Commercial Office in ${formattedName}`,
          locality: formattedName,
          city: 'Indore',
          price: '1,25,000',
          area: 2500,
          purpose: 'rent',
          category: 'office',
          isVerified: true,
          image: '/hero-house.png',
          slug: `office-space-${locationSlug}`
        },
        {
          id: 'comm-loc-2',
          title: `Ground Floor Retail Showroom in ${formattedName}`,
          locality: formattedName,
          city: 'Indore',
          price: '2,80,000',
          area: 1800,
          purpose: 'rent',
          category: 'showroom',
          isVerified: true,
          image: '/hero-house.png',
          slug: `retail-showroom-${locationSlug}`
        }
      ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="max-w-[1400px] mx-auto w-full px-6 py-10 flex-1">
        <Breadcrumbs
          items={[
            { label: 'Commercial', href: '/commercial' },
            { label: formattedName }
          ]}
        />

        <div className="mt-6 mb-8">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-foreground">
            Commercial Properties in {formattedName}, Indore
          </h1>
          <p className="text-muted-foreground text-sm mt-2 max-w-2xl">
            Explore commercial office floors, showrooms, shops, and IT spaces in {formattedName}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProperties.map((prop) => (
            <PropertyCard key={prop.id} property={prop} module="commercial" />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
