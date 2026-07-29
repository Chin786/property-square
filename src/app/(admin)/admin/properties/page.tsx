import Link from 'next/link'
import { 
  ShieldCheck, 
  Building2, 
  MapPin, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  Star,
  Plus
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function AdminPropertiesPage() {
  const supabase = await createClient()

  // Query all properties
  const { data: properties } = await supabase
    .from('properties')
    .select('*, localities(name)')

  const inventory = (properties && properties.length > 0) ? properties : [
    {
      id: 'inv-1',
      title: '3 BHK Modern Luxury Apartment in Vijay Nagar',
      locality: 'Vijay Nagar',
      price: '85,00,000',
      purpose: 'sale',
      category: 'apartment',
      status: 'PUBLISHED',
      created_at: '29 July 2026',
      is_featured: true
    },
    {
      id: 'inv-2',
      title: 'Luxury 4 BHK Villa on Bypass Road',
      locality: 'Bypass Road',
      price: '2,45,00,000',
      purpose: 'sale',
      category: 'villa',
      status: 'PUBLISHED',
      created_at: '28 July 2026',
      is_featured: false
    },
    {
      id: 'inv-3',
      title: 'Commercial Office Space on AB Road',
      locality: 'Palasia',
      price: '1,20,000 / mo',
      purpose: 'rent',
      category: 'commercial',
      status: 'SUBMITTED',
      created_at: '29 July 2026',
      is_featured: false
    }
  ]

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col md:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-card border-r border-border p-6 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <h1 className="font-serif text-xl font-bold text-foreground">
              Admin Console
            </h1>
          </div>

          <nav className="space-y-1">
            <Link 
              href="/admin/overview" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Building2 className="w-5 h-5 text-muted-foreground" />
              Overview
            </Link>

            <Link 
              href="/admin/moderation" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <ShieldCheck className="w-5 h-5 text-muted-foreground" />
              Moderation Queue
            </Link>

            <Link 
              href="/admin/properties" 
              className="flex items-center justify-between px-4 py-3 rounded-lg bg-primary text-white font-medium text-sm"
            >
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5" />
                All Listings
              </div>
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                {inventory.length}
              </span>
            </Link>

            <Link 
              href="/admin/locations" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <MapPin className="w-5 h-5 text-muted-foreground" />
              Location Master
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Inventory Content */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Property Inventory</h2>
            <p className="text-muted-foreground mt-1">Manage published properties, toggle featured status, or unpublish listings.</p>
          </div>
          <Link href="/account/post-property">
            <Button className="bg-primary text-white hover:bg-primary/90 gap-2 h-11 px-6 rounded-xl">
              <Plus className="w-5 h-5" /> Post New Property
            </Button>
          </Link>
        </div>

        {/* Search & Table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <div className="relative w-72">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
              <input 
                type="text" 
                placeholder="Search inventory..."
                className="w-full pl-9 pr-4 py-2 border border-border rounded-lg text-sm bg-background"
              />
            </div>

            <div className="flex items-center gap-2">
              <select className="border border-border rounded-lg px-3 py-2 bg-background text-xs font-semibold text-foreground">
                <option value="ALL">All Statuses</option>
                <option value="PUBLISHED">Published</option>
                <option value="SUBMITTED">Pending Review</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/40 border-b border-border text-muted-foreground uppercase text-xs">
                <tr>
                  <th className="px-6 py-4 font-semibold">Title</th>
                  <th className="px-6 py-4 font-semibold">Locality</th>
                  <th className="px-6 py-4 font-semibold">Price</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {inventory.map((item: any) => (
                  <tr key={item.id} className="hover:bg-muted/10 transition-colors">
                    <td className="px-6 py-4 font-bold text-foreground">
                      <div className="flex items-center gap-2">
                        {item.is_featured && <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />}
                        <span>{item.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{item.locality || item.localities?.name || 'Indore'}</td>
                    <td className="px-6 py-4 font-bold text-foreground">₹ {item.price}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        item.status === 'PUBLISHED'
                          ? 'bg-emerald-500/10 text-emerald-600'
                          : 'bg-amber-500/10 text-amber-600'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/property/${item.id}`}>
                          <Button size="sm" variant="outline" className="h-8 px-2.5">
                            <Eye className="w-3.5 h-3.5" />
                          </Button>
                        </Link>
                        <Button size="sm" variant="outline" className="h-8 text-xs font-medium">
                          {item.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
