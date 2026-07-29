import Link from 'next/link'
import { ShieldCheck, ShieldAlert, CheckCircle2, XCircle, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function AdminReportedPage() {
  const supabase = await createClient()

  // Query reported listings
  const { data: reports } = await (supabase as any)
    .from('reported_listings')
    .select('*, properties(title, localities(name))')

  const queue = (reports && reports.length > 0) ? reports : [
    {
      id: 'rep-1',
      property_title: '2 BHK Flat in Vijay Nagar',
      locality: 'Vijay Nagar',
      reason: 'Incorrect price listed. Owner is asking for 30k instead of 22k.',
      status: 'pending',
      created_at: '1 hour ago'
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
          <Link href="/admin/reported" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-semibold">
            <ShieldAlert className="w-4 h-4" />
            Reported Queue
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">User Reported Listings</h2>
            <p className="text-xs text-muted-foreground mt-1">Review flagged listings, inspect report reasons, and unpublish violating listings.</p>
          </div>
        </div>

        <div className="space-y-4">
          {queue.map((item: any) => (
            <div key={item.id} className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="bg-destructive/10 text-destructive px-2.5 py-0.5 rounded-full text-xs font-bold uppercase">
                    FLAGGED
                  </span>
                  <span className="text-xs text-muted-foreground">{item.created_at}</span>
                </div>
                <h3 className="font-bold text-lg text-foreground">{item.property_title || item.properties?.title}</h3>
                <p className="text-xs text-muted-foreground"><strong>Reason:</strong> "{item.reason}"</p>
              </div>

              <div className="flex lg:flex-col items-center justify-center gap-2 shrink-0">
                <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl h-10">
                  Dismiss Report
                </Button>
                <Button size="sm" variant="outline" className="w-full border-destructive text-destructive hover:bg-destructive/10 text-xs font-bold rounded-xl h-10">
                  Unpublish Property
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
