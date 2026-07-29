import Link from 'next/link'
import { 
  ShieldCheck, 
  Calendar, 
  MapPin, 
  Building2, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  MessageSquare,
  UserCheck
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function AdminVisitsPage() {
  const supabase = await createClient()

  // Query site visits from database
  const { data: visits } = await supabase
    .from('site_visits')
    .select('*, properties(title, localities(name))')

  const appointments = (visits && visits.length > 0) ? visits : [
    {
      id: 'visit-1',
      visitor_name: 'Rajesh Agrawal',
      phone: '+91 98123 45678',
      property_title: '3 BHK Modern Luxury Apartment in Vijay Nagar',
      locality: 'Vijay Nagar',
      date: 'Tomorrow, 2:30 PM',
      status: 'Requested',
      notes: 'Wants to visit with family. Prefer afternoon slot.'
    },
    {
      id: 'visit-2',
      visitor_name: 'Sunita Jain',
      phone: '+91 98987 65432',
      property_title: 'Luxury 4 BHK Villa on Bypass Road',
      locality: 'Bypass Road',
      date: '31 July 2026, 11:00 AM',
      status: 'Confirmed',
      notes: 'Confirmed with owner. Meeting at project entrance.'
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
              href="/admin/moderation" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <ShieldCheck className="w-5 h-5 text-muted-foreground" />
              Moderation Queue
            </Link>

            <Link 
              href="/admin/inquiries" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <MessageSquare className="w-5 h-5 text-muted-foreground" />
              Inquiries & Leads
            </Link>

            <Link 
              href="/admin/visits" 
              className="flex items-center justify-between px-4 py-3 rounded-lg bg-primary text-white font-medium text-sm"
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5" />
                Site Visits
              </div>
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                {appointments.length}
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

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Site Visits Schedule</h2>
            <p className="text-muted-foreground mt-1">Manage buyer site visit requests, confirm date/times, and assign property escorts.</p>
          </div>
        </div>

        {/* Appointments List */}
        <div className="space-y-6">
          {appointments.map((app: any) => (
            <div key={app.id} className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase ${
                    app.status === 'Confirmed' 
                      ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20' 
                      : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                  }`}>
                    {app.status}
                  </span>
                  <span className="text-xs font-bold text-primary flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {app.date}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {app.visitor_name ? app.visitor_name[0] : 'V'}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{app.visitor_name}</h3>
                    <p className="text-xs text-muted-foreground">{app.phone}</p>
                  </div>
                </div>

                <div className="bg-muted/20 p-3 rounded-xl border border-border text-sm text-foreground">
                  <span className="font-semibold block text-xs text-muted-foreground mb-1">Target Property:</span>
                  <div className="font-bold">{app.property_title || app.properties?.title}</div>
                  <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-primary" /> {app.locality || app.properties?.localities?.name || 'Indore'}
                  </div>
                </div>

                {app.notes && (
                  <p className="text-xs text-muted-foreground bg-card p-3 rounded-lg border border-border">
                    <strong>Visitor Notes:</strong> {app.notes}
                  </p>
                )}
              </div>

              {/* Visit Actions */}
              <div className="flex lg:flex-col items-center justify-center gap-3 shrink-0 lg:border-l lg:border-border lg:pl-6">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white gap-2 h-11 px-6 rounded-xl">
                  <CheckCircle2 className="w-4 h-4" /> Confirm Visit
                </Button>

                <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted/30 gap-2 h-11 px-6 rounded-xl">
                  <Clock className="w-4 h-4 text-muted-foreground" /> Reschedule
                </Button>

                <Button variant="outline" className="w-full border-destructive/30 text-destructive hover:bg-destructive/10 gap-2 h-11 px-6 rounded-xl">
                  <XCircle className="w-4 h-4" /> Cancel
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
