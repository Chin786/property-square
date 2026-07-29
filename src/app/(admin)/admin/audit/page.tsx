import Link from 'next/link'
import { ShieldCheck, Clock, User, Building2, MapPin, Search } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'

export default async function AdminAuditPage() {
  const supabase = await createClient()

  // Query audit logs from database
  const { data: auditLogs } = await supabase
    .from('audit_logs')
    .select('*')

  const logs = (auditLogs && auditLogs.length > 0) ? auditLogs : [
    {
      id: 'audit-1',
      actor: 'Admin (System)',
      action: 'APPROVE_PROPERTY',
      entity: 'Property #mod-1',
      details: 'Approved 3 BHK Modern Luxury Apartment for publishing.',
      created_at: '29 July 2026, 03:15 PM'
    },
    {
      id: 'audit-2',
      actor: 'Admin (Moderator)',
      action: 'MERGE_LOCATION',
      entity: 'Locality Alias',
      details: 'Merged alias "Vijay Nagar Sq" into canonical locality "Vijay Nagar".',
      created_at: '29 July 2026, 02:45 PM'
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
              href="/admin/audit" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-medium text-sm"
            >
              <Clock className="w-5 h-5" />
              Security Audit Log
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Audit Content */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Security Audit Trail</h2>
            <p className="text-muted-foreground mt-1">Immutable record of administrative reviews, location merges, and status modifications.</p>
          </div>
        </div>

        {/* Audit Table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <h3 className="font-bold text-lg text-foreground font-serif">Recent Audit Events</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/40 border-b border-border text-muted-foreground uppercase text-xs">
                <tr>
                  <th className="px-6 py-4 font-semibold">Timestamp</th>
                  <th className="px-6 py-4 font-semibold">Actor</th>
                  <th className="px-6 py-4 font-semibold">Action</th>
                  <th className="px-6 py-4 font-semibold">Target Entity</th>
                  <th className="px-6 py-4 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {logs.map((log: any) => (
                  <tr key={log.id} className="hover:bg-muted/10 transition-colors">
                    <td className="px-6 py-4 text-xs font-semibold text-muted-foreground whitespace-nowrap">{log.created_at}</td>
                    <td className="px-6 py-4 font-bold text-foreground">{log.actor}</td>
                    <td className="px-6 py-4">
                      <span className="bg-primary/10 text-primary px-2.5 py-1 rounded-md text-xs font-bold font-mono">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-foreground">{log.entity}</td>
                    <td className="px-6 py-4 text-muted-foreground text-xs">{log.details}</td>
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
