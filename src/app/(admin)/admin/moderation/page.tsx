import Link from 'next/link'
import { 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Building2, 
  MapPin, 
  IndianRupee, 
  Eye,
  Search,
  Filter
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function AdminModerationPage() {
  const supabase = await createClient()

  // Query pending properties for moderation
  const { data: pendingProperties } = await supabase
    .from('properties')
    .select('*, localities(name)')
    .eq('status', 'SUBMITTED')

  interface ModerationItem {
    id: string
    title: string
    locality: string
    price: string
    area: number
    bhk: number | null
    purpose: string
    posted_by: string
    submitted_at: string
    score: number
  }

  const queue: ModerationItem[] = (pendingProperties && pendingProperties.length > 0) 
    ? pendingProperties.map((p: any) => ({
        id: p.id,
        title: p.title || 'Untitled Property',
        locality: p.localities?.name || 'Indore',
        price: p.price?.toString() || '0',
        area: p.area || 0,
        bhk: p.bedrooms || null,
        purpose: p.purpose || 'sale',
        posted_by: 'Registered Owner',
        submitted_at: 'Just now',
        score: 85
      }))
    : [
        {
          id: 'mod-1',
          title: '3 BHK Modern Luxury Apartment in Vijay Nagar',
          locality: 'Vijay Nagar',
          price: '85,00,000',
          area: 1650,
          bhk: 3,
          purpose: 'sale',
          posted_by: 'Owner (Ramesh Sharma)',
          submitted_at: '10 mins ago',
          score: 90
        },
        {
          id: 'mod-2',
          title: 'Commercial Office Space on AB Road',
          locality: 'Palasia',
          price: '1,20,000 / mo',
          area: 2400,
          bhk: null,
          purpose: 'rent',
          posted_by: 'Agent (Indore Prime Properties)',
          submitted_at: '45 mins ago',
          score: 75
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
              className="flex items-center justify-between px-4 py-3 rounded-lg bg-primary text-white font-medium text-sm"
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5" />
                Moderation Queue
              </div>
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                {queue.length}
              </span>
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
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <MapPin className="w-5 h-5 text-muted-foreground" />
              Location Master
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Moderation Content */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Listing Moderation Queue</h2>
            <p className="text-muted-foreground mt-1">Review pending property submissions, check quality scores, and approve for publishing.</p>
          </div>
        </div>

        {/* Pending Queue List */}
        <div className="space-y-6">
          {queue.map((item) => (
            <div key={item.id} className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-amber-500/10 text-amber-600 border border-amber-500/20 px-3 py-0.5 rounded-full text-xs font-bold uppercase">
                    PENDING REVIEW
                  </span>
                  <span className="text-xs text-muted-foreground">Submitted {item.submitted_at}</span>
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                    Score: {item.score}%
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground font-serif mb-2">{item.title}</h3>
                
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-primary" /> {item.locality}, Indore
                  </span>
                  <span className="flex items-center gap-1 font-bold text-foreground">
                    <IndianRupee className="w-4 h-4 text-primary" /> ₹ {item.price}
                  </span>
                  <span>{item.area} sqft</span>
                  {item.bhk && <span>{item.bhk} BHK</span>}
                </div>

                <div className="text-xs text-muted-foreground pt-3 border-t border-border flex items-center gap-2">
                  <span>Posted by:</span>
                  <span className="font-semibold text-foreground">{item.posted_by}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex lg:flex-col items-center justify-center gap-3 shrink-0 lg:border-l lg:border-border lg:pl-6">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white gap-2 h-11 px-6 rounded-xl">
                  <CheckCircle2 className="w-5 h-5" /> Approve & Publish
                </Button>

                <Button variant="outline" className="w-full border-amber-500 text-amber-600 hover:bg-amber-50 gap-2 h-11 px-6 rounded-xl">
                  <AlertCircle className="w-5 h-5" /> Request Changes
                </Button>

                <Button variant="outline" className="w-full border-destructive text-destructive hover:bg-destructive/10 gap-2 h-11 px-6 rounded-xl">
                  <XCircle className="w-5 h-5" /> Reject
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
