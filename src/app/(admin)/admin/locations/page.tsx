import Link from 'next/link'
import { 
  ShieldCheck, 
  MapPin, 
  Plus, 
  Search, 
  Building2,
  CheckCircle2,
  GitMerge,
  ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function AdminLocationsPage() {
  const supabase = await createClient()

  // Query canonical localities for Indore
  const { data: localities } = await supabase
    .from('localities')
    .select('*, cities(name, states(name))')

  const displayLocalities = (localities && localities.length > 0) ? localities : [
    { id: '1', name: 'Vijay Nagar', city: 'Indore', state: 'Madhya Pradesh', listings_count: 145, status: 'Active' },
    { id: '2', name: 'Palasia', city: 'Indore', state: 'Madhya Pradesh', listings_count: 89, status: 'Active' },
    { id: '3', name: 'Super Corridor', city: 'Indore', state: 'Madhya Pradesh', listings_count: 112, status: 'Active' },
    { id: '4', name: 'Bhawarkua', city: 'Indore', state: 'Madhya Pradesh', listings_count: 67, status: 'Active' },
    { id: '5', name: 'Nipania', city: 'Indore', state: 'Madhya Pradesh', listings_count: 94, status: 'Active' },
    { id: '6', name: 'Bypass Road', city: 'Indore', state: 'Madhya Pradesh', listings_count: 130, status: 'Active' },
  ]

  const pendingRequests = [
    { id: 'req-1', suggested_name: 'Vijay Nagar Square', matched_canonical: 'Vijay Nagar', count: 3 },
    { id: 'req-2', suggested_name: 'Old Palasia', matched_canonical: 'Palasia', count: 5 },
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
              href="/admin/moderation" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <ShieldCheck className="w-5 h-5 text-muted-foreground" />
              Moderation Queue
            </Link>

            <Link 
              href="/admin/properties" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Building2 className="w-5 h-5 text-muted-foreground" />
              All Listings
            </Link>

            <Link 
              href="/admin/locations" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-medium text-sm"
            >
              <MapPin className="w-5 h-5" />
              Location Master
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Location Master Manager</h2>
            <p className="text-muted-foreground mt-1">Manage canonical State → City → Locality hierarchy and merge user-submitted location requests.</p>
          </div>
          <Button className="bg-primary text-white hover:bg-primary/90 gap-2 h-11 px-6 rounded-xl">
            <Plus className="w-5 h-5" /> Add New Locality
          </Button>
        </div>

        {/* Pending Location Merge Requests */}
        {pendingRequests.length > 0 && (
          <div className="bg-card border border-amber-500/30 bg-amber-500/5 rounded-2xl p-6 mb-8">
            <h3 className="text-lg font-bold text-amber-800 flex items-center gap-2 mb-3">
              <GitMerge className="w-5 h-5" /> Pending Location Requests ({pendingRequests.length})
            </h3>
            <p className="text-xs text-amber-700 mb-4">
              Users submitted unknown localities during property posting. Review and merge them into canonical records to prevent duplicates.
            </p>

            <div className="space-y-3">
              {pendingRequests.map((req) => (
                <div key={req.id} className="bg-card border border-border rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="font-semibold text-foreground">{req.suggested_name}</span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs bg-primary/10 text-primary font-bold px-2.5 py-1 rounded">
                      Canonical: {req.matched_canonical}
                    </span>
                    <span className="text-xs text-muted-foreground">({req.count} listings tagged)</span>
                  </div>
                  <Button size="sm" className="bg-primary text-white hover:bg-primary/90 gap-1 rounded-lg">
                    Merge Alias
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Canonical Localities Table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <h3 className="font-bold text-lg text-foreground font-serif">Indore Canonical Localities</h3>
            <div className="relative">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
              <input 
                type="text" 
                placeholder="Search localities..."
                className="pl-9 pr-4 py-2 border border-border rounded-lg text-sm bg-background"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/40 border-b border-border text-muted-foreground uppercase text-xs">
                <tr>
                  <th className="px-6 py-4 font-semibold">Locality Name</th>
                  <th className="px-6 py-4 font-semibold">City</th>
                  <th className="px-6 py-4 font-semibold">State</th>
                  <th className="px-6 py-4 font-semibold">Active Listings</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {displayLocalities.map((loc: any) => (
                  <tr key={loc.id} className="hover:bg-muted/10 transition-colors">
                    <td className="px-6 py-4 font-bold text-foreground">{loc.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">{loc.city || 'Indore'}</td>
                    <td className="px-6 py-4 text-muted-foreground">{loc.state || 'Madhya Pradesh'}</td>
                    <td className="px-6 py-4 font-semibold text-primary">{loc.listings_count || 0}</td>
                    <td className="px-6 py-4">
                      <span className="bg-emerald-500/10 text-emerald-600 px-2.5 py-1 rounded-full text-xs font-bold">
                        ACTIVE
                      </span>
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
