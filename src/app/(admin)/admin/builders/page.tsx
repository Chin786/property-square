import Link from 'next/link'
import { ShieldCheck, Building2, Plus, Phone, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function AdminBuildersPage() {
  const supabase = await createClient()

  // Query builders
  const { data: builders } = await (supabase as any).from('builders').select('*')

  const list = (builders && builders.length > 0) ? builders : [
    {
      id: 'b-1',
      name: 'ApollDB Developers',
      rera_number: 'MPRERA-REG-2021-001',
      phone: '+91 98260 11111',
      website: 'https://apolldb.com',
      established_year: 2005
    },
    {
      id: 'b-2',
      name: 'Malwa Infra InfraTech',
      rera_number: 'MPRERA-REG-2022-045',
      phone: '+91 98260 22222',
      website: 'https://malwainfra.com',
      established_year: 2012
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
          <Link href="/admin/projects" className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50">
            Projects & Units
          </Link>
          <Link href="/admin/builders" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-semibold">
            <Building2 className="w-4 h-4" />
            Builder Profiles
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Developer & Builder Profiles</h2>
            <p className="text-xs text-muted-foreground mt-1">Manage verified builder accounts, corporate RERA IDs, and official contact details.</p>
          </div>
          <Button className="bg-primary text-white rounded-xl gap-2 h-11 px-6">
            <Plus className="w-4 h-4" /> Add Builder Profile
          </Button>
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/40 border-b border-border uppercase text-[11px] font-bold text-muted-foreground">
              <tr>
                <th className="px-6 py-4">Developer Name</th>
                <th className="px-6 py-4">RERA License</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Website</th>
                <th className="px-6 py-4">Est. Year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {list.map((item: any) => (
                <tr key={item.id} className="hover:bg-muted/10">
                  <td className="px-6 py-4 font-bold text-foreground font-serif text-sm">{item.name}</td>
                  <td className="px-6 py-4 font-mono text-primary font-bold">{item.rera_number}</td>
                  <td className="px-6 py-4 text-muted-foreground">{item.phone}</td>
                  <td className="px-6 py-4 text-primary underline">{item.website}</td>
                  <td className="px-6 py-4 text-muted-foreground font-semibold">{item.established_year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
