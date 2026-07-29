import Link from 'next/link'
import { ShieldCheck, Building2, MapPin, Search, Eye, Plus, Layers, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function AdminProjectsPage() {
  const supabase = await createClient()

  // Query projects
  const { data: projects } = await (supabase as any)
    .from('projects')
    .select('*, builders(name), localities(name), project_units(*)')

  const inventory = (projects && projects.length > 0) ? projects : [
    {
      id: 'proj-inv-1',
      name: 'ApollDB Grand Square',
      builder: 'ApollDB Developers',
      locality: 'Vijay Nagar',
      status: 'under_construction',
      rera_number: 'P-IND-24-3401',
      units_count: 3
    },
    {
      id: 'proj-inv-2',
      name: 'Malwa IT & Business Park',
      builder: 'Malwa Infra Tech',
      locality: 'Super Corridor',
      status: 'new_launch',
      rera_number: 'P-IND-25-4102',
      units_count: 2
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
          <Link href="/admin/projects" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-semibold">
            <Building2 className="w-4 h-4" />
            Projects & Units
          </Link>
          <Link href="/admin/builders" className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50">
            Builder Profiles
          </Link>
          <Link href="/admin/brochure-leads" className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50">
            Brochure Leads
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Builder Projects & Units</h2>
            <p className="text-xs text-muted-foreground mt-1">Manage architectural projects, RERA registrations, and unit configuration pricing.</p>
          </div>
          <Button className="bg-primary text-white rounded-xl gap-2 h-11 px-6">
            <Plus className="w-4 h-4" /> Add New Project
          </Button>
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/40 border-b border-border uppercase text-[11px] font-bold text-muted-foreground">
              <tr>
                <th className="px-6 py-4">Project Name</th>
                <th className="px-6 py-4">Developer</th>
                <th className="px-6 py-4">Locality</th>
                <th className="px-6 py-4">RERA Reg.</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inventory.map((item: any) => (
                <tr key={item.id} className="hover:bg-muted/10">
                  <td className="px-6 py-4 font-bold text-foreground font-serif text-sm">{item.name}</td>
                  <td className="px-6 py-4 text-muted-foreground font-semibold">{item.builder || item.builders?.name || 'Developer'}</td>
                  <td className="px-6 py-4 text-muted-foreground">{item.locality || item.localities?.name || 'Indore'}</td>
                  <td className="px-6 py-4 font-mono font-bold text-primary">{item.rera_number}</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-500/10 text-blue-600 px-2.5 py-1 rounded-full font-bold uppercase text-[10px]">
                      {item.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link href={`/projects/${item.slug || item.id}`}>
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
