import Link from 'next/link'
import { ShieldCheck, Download, Phone, Mail, CheckCircle2, UserCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default async function AdminBrochureLeadsPage() {
  const supabase = await createClient()

  // Query brochure leads
  const { data: leads } = await (supabase as any)
    .from('brochure_leads')
    .select('*, projects(name)')

  const brochureLeads = (leads && leads.length > 0) ? leads : [
    {
      id: 'bl-1',
      name: 'Vikas Dubey',
      phone: '+91 98930 12345',
      email: 'vikas@example.com',
      project_name: 'ApollDB Grand Square',
      created_at: '20 mins ago',
      status: 'New'
    },
    {
      id: 'bl-2',
      name: 'Megha Sharma',
      phone: '+91 98270 98765',
      email: 'megha@example.com',
      project_name: 'Malwa IT & Business Park',
      created_at: '2 hours ago',
      status: 'Contacted'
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
          <Link href="/admin/brochure-leads" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-semibold">
            <Download className="w-4 h-4" />
            Brochure Leads
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Project Brochure Leads</h2>
            <p className="text-xs text-muted-foreground mt-1">Track high-intent leads generated from PDF brochure downloads.</p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/40 border-b border-border uppercase text-[11px] font-bold text-muted-foreground">
              <tr>
                <th className="px-6 py-4">Lead Name</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Target Project</th>
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4 text-right">Outreach</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {brochureLeads.map((lead: any) => (
                <tr key={lead.id} className="hover:bg-muted/10">
                  <td className="px-6 py-4 font-bold text-foreground">{lead.name}</td>
                  <td className="px-6 py-4 font-semibold text-foreground">{lead.phone}</td>
                  <td className="px-6 py-4 text-muted-foreground">{lead.email}</td>
                  <td className="px-6 py-4 font-bold text-primary">{lead.project_name || lead.projects?.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{lead.created_at}</td>
                  <td className="px-6 py-4 text-right">
                    <a
                      href={`https://wa.me/${lead.phone?.replace(/\D/g, '')}?text=Hi ${lead.name}, thank you for downloading the brochure for ${lead.project_name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg font-bold text-[11px]"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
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
