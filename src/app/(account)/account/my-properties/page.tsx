import Image from 'next/image'
import Link from 'next/link'
import { Building2, MapPin, Plus, Eye, Edit, Trash2, ShieldCheck, Heart, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function MyPropertiesPage() {
  const supabase = await createClient()

  // Query user properties
  const { data: userProperties } = await supabase
    .from('properties')
    .select('*, localities(name)')

  const listings = (userProperties && userProperties.length > 0) ? userProperties : [
    {
      id: 'my-1',
      title: '3 BHK Modern Luxury Apartment in Vijay Nagar',
      locality: 'Vijay Nagar',
      price: '85,00,000',
      status: 'PUBLISHED',
      created_at: '29 July 2026',
      leads_count: 5,
      views_count: 142
    },
    {
      id: 'my-2',
      title: '2 BHK Residential Flat near Palasia',
      locality: 'Palasia',
      price: '42,00,000',
      status: 'SUBMITTED',
      created_at: '29 July 2026',
      leads_count: 0,
      views_count: 12
    }
  ]

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col md:flex-row">
      {/* Sidebar */}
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
              href="/account/my-properties" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-medium text-sm"
            >
              <Building2 className="w-5 h-5" />
              My Properties
            </Link>

            <Link 
              href="/account/saved" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Heart className="w-5 h-5 text-muted-foreground" />
              Saved Properties
            </Link>

            <Link 
              href="/account/inquiries" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <MessageSquare className="w-5 h-5 text-muted-foreground" />
              My Enquiries
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">My Listed Properties</h2>
            <p className="text-muted-foreground mt-1">Manage your active, under review, or draft property listings.</p>
          </div>
          <Link href="/account/post-property">
            <Button className="bg-primary text-white hover:bg-primary/90 gap-2 h-11 px-6 rounded-xl">
              <Plus className="w-5 h-5" /> Post New Property
            </Button>
          </Link>
        </div>

        {/* Listings Grid */}
        <div className="space-y-6">
          {listings.map((item: any) => (
            <div key={item.id} className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase ${
                    item.status === 'PUBLISHED'
                      ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                      : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                  }`}>
                    {item.status === 'PUBLISHED' ? 'Published' : 'Under Review'}
                  </span>
                  <span className="text-xs text-muted-foreground">Posted on {item.created_at}</span>
                </div>

                <h3 className="font-bold text-xl text-foreground font-serif">{item.title}</h3>
                
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-primary" /> {item.locality || item.localities?.name || 'Indore'}
                  <span className="ml-2 font-bold text-foreground">₹ {item.price}</span>
                </p>

                <div className="flex items-center gap-6 pt-3 text-xs text-muted-foreground border-t border-border">
                  <span><strong>{item.views_count || 0}</strong> Views</span>
                  <span><strong>{item.leads_count || 0}</strong> Buyer Inquiries</span>
                </div>
              </div>

              {/* Listing Actions */}
              <div className="flex lg:flex-col items-center justify-center gap-3 shrink-0 lg:border-l lg:border-border lg:pl-6">
                <Link href={`/property/${item.id}`} className="w-full">
                  <Button variant="outline" className="w-full justify-center gap-2">
                    <Eye className="w-4 h-4" /> View Page
                  </Button>
                </Link>

                <Button variant="outline" className="w-full justify-center gap-2">
                  <Edit className="w-4 h-4" /> Edit Details
                </Button>

                <Button variant="outline" className="w-full justify-center gap-2 border-destructive/30 text-destructive hover:bg-destructive/10">
                  <Trash2 className="w-4 h-4" /> Unpublish
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
