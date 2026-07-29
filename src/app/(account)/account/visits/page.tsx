import Link from 'next/link'
import { Calendar, MapPin, Building2, Clock, CheckCircle2, Heart, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function UserVisitsPage() {
  const supabase = await createClient()

  // Query site visits for logged in user
  const { data: userVisits } = await supabase
    .from('site_visits')
    .select('*, properties(*, localities(name))')

  const list = (userVisits && userVisits.length > 0) ? userVisits : [
    {
      id: 'usr-v-1',
      property_title: '3 BHK Modern Luxury Apartment in Vijay Nagar',
      locality: 'Vijay Nagar',
      date: 'Tomorrow, 2:30 PM',
      status: 'Confirmed',
      escort_name: 'Vikram Singh (Indore Representative)'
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
              href="/account/saved" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Heart className="w-5 h-5 text-muted-foreground" />
              Saved Properties
            </Link>

            <Link 
              href="/account/visits" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-medium text-sm"
            >
              <Calendar className="w-5 h-5" />
              Site Visits
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">My Site Visits</h2>
            <p className="text-muted-foreground mt-1">Track scheduled property appointments and escort details.</p>
          </div>
        </div>

        {/* Visits List */}
        <div className="space-y-6">
          {list.map((item: any) => (
            <div key={item.id} className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 px-3 py-0.5 rounded-full text-xs font-bold uppercase">
                    {item.status}
                  </span>
                  <span className="text-xs font-bold text-primary flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Scheduled for: {item.date}
                  </span>
                </div>

                <h3 className="font-bold text-xl text-foreground font-serif">
                  {item.property_title || item.properties?.title}
                </h3>

                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-primary" /> {item.locality || item.properties?.localities?.name || 'Indore'}
                </p>

                {item.escort_name && (
                  <div className="bg-primary/5 p-3 rounded-xl border border-primary/20 text-xs text-foreground">
                    <strong className="block text-primary mb-0.5">Assigned Visit Escort:</strong>
                    {item.escort_name}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex lg:flex-col items-center justify-center gap-3 shrink-0 lg:border-l lg:border-border lg:pl-6">
                <Link href={`/property/${item.properties?.id || 'demo-1'}`}>
                  <Button variant="outline" className="w-full">
                    Property Details
                  </Button>
                </Link>
                <Button variant="outline" className="w-full text-destructive border-destructive/30 hover:bg-destructive/10">
                  Cancel Visit
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
