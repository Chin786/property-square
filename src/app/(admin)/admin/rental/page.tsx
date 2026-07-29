import Link from 'next/link'
import { ShieldCheck, Building2, MapPin, Search, Eye, Filter, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function AdminRentalPage() {
  const supabase = await createClient()

  // Query rental properties
  const { data: rentals } = await supabase
    .from('properties')
    .select('*, localities(name), rental_details(*)')
    .eq('purpose', 'rent')

  const inventory = (rentals && rentals.length > 0) ? rentals : [
    {
      id: 'rent-inv-1',
      title: 'Fully Furnished 2 BHK Flat in Vijay Nagar',
      locality: 'Vijay Nagar',
      price: '22,000 / mo',
      deposit: '44,000',
      status: 'PUBLISHED',
      tenant_preference: 'Bachelors or Family'
    },
    {
      id: 'rent-inv-2',
      title: '3 BHK Builder Floor with Terrace in Palasia',
      locality: 'Palasia',
      price: '35,000 / mo',
      deposit: '70,000',
      status: 'PUBLISHED',
      tenant_preference: 'Family'
    }
  ]

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-card border-r border-border p-6 shrink-0">
        <div className="flex items-center gap-2 mb-8">
          <ShieldCheck className="w-6 h-6 text-primary" />
          <h1 className="font-serif text-xl font-bold text-foreground">Admin Console</h1>
        </div>

        <nav className="space-y-1 text-sm font-medium">
          <Link href="/admin/overview" className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50">
            Overview
          </Link>
          <Link href="/admin/rental" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-semibold">
            <Building2 className="w-4 h-4" />
            Rental Inventory
          </Link>
          <Link href="/admin/commercial" className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50">
            Commercial Inventory
          </Link>
          <Link href="/admin/projects" className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50">
            Projects & Units
          </Link>
          <Link href="/admin/brochure-leads" className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50">
            Brochure Leads
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Rental Inventory</h2>
            <p className="text-xs text-muted-foreground mt-1">Manage rental property listings, deposit terms, and publishing status.</p>
          </div>
          <Link href="/account/post-property">
            <Button className="bg-primary text-white rounded-xl gap-2 h-11 px-6">
              <Plus className="w-4 h-4" /> Add Rental Property
            </Button>
          </Link>
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-border flex justify-between items-center">
            <div className="relative w-72">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
              <input type="text" placeholder="Search rental inventory..." className="w-full pl-9 pr-4 py-2 border rounded-lg text-xs bg-background" />
            </div>
          </div>

          <table className="w-full text-left text-xs">
            <thead className="bg-muted/40 border-b border-border uppercase text-[11px] font-bold text-muted-foreground">
              <tr>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Locality</th>
                <th className="px-6 py-4">Rent</th>
                <th className="px-6 py-4">Deposit</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inventory.map((item: any) => (
                <tr key={item.id} className="hover:bg-muted/10">
                  <td className="px-6 py-4 font-bold text-foreground">{item.title}</td>
                  <td className="px-6 py-4 text-muted-foreground">{item.locality || item.localities?.name || 'Indore'}</td>
                  <td className="px-6 py-4 font-bold text-foreground">₹ {item.price}</td>
                  <td className="px-6 py-4 text-muted-foreground">₹ {item.deposit || '36,000'}</td>
                  <td className="px-6 py-4">
                    <span className="bg-emerald-500/10 text-emerald-600 px-2.5 py-1 rounded-full font-bold">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link href={`/rent/property/${item.id}`}>
                      <Button size="sm" variant="outline" className="h-8 px-2.5">
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
