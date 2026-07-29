import Link from 'next/link'
import { 
  ShieldCheck, 
  MessageSquare, 
  Phone, 
  Mail, 
  MapPin, 
  Building2, 
  Search, 
  UserCheck,
  Calendar,
  Filter
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default async function AdminInquiriesPage() {
  const supabase = await createClient()

  // Fetch inquiries from database
  const { data: inquiries } = await supabase
    .from('inquiries')
    .select('*, properties(title, price, localities(name))')

  const leads = (inquiries && inquiries.length > 0) ? inquiries : [
    {
      id: 'lead-1',
      buyer_name: 'Anit Kumar',
      phone: '+91 98765 12345',
      message: 'I am interested in viewing this 3 BHK flat this weekend. Please call back.',
      property_title: '3 BHK Apartment in Vijay Nagar',
      locality: 'Vijay Nagar',
      price: '85,00,000',
      status: 'New',
      created_at: '15 mins ago',
      assigned_to: 'Unassigned'
    },
    {
      id: 'lead-2',
      buyer_name: 'Priya Verma',
      phone: '+91 98234 56789',
      message: 'Looking for rental negotiation. Is price negotiable?',
      property_title: 'Commercial Office Space in Palasia',
      locality: 'Palasia',
      price: '1,20,000 / mo',
      status: 'Contacted',
      created_at: '2 hours ago',
      assigned_to: 'Vikram Singh (Staff)'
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
              className="flex items-center justify-between px-4 py-3 rounded-lg bg-primary text-white font-medium text-sm"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5" />
                Inquiries & Leads
              </div>
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                {leads.length}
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
            <h2 className="text-3xl font-serif font-bold text-foreground">Inbound Leads Pipeline</h2>
            <p className="text-muted-foreground mt-1">Track buyer enquiries, assign lead managers, and trigger WhatsApp outreach.</p>
          </div>
        </div>

        {/* Lead List */}
        <div className="space-y-6">
          {leads.map((lead: any) => (
            <div key={lead.id} className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase ${
                    lead.status === 'New' 
                      ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20' 
                      : 'bg-primary/10 text-primary'
                  }`}>
                    {lead.status || 'New Lead'}
                  </span>
                  <span className="text-xs text-muted-foreground">{lead.created_at || 'Just now'}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {lead.buyer_name ? lead.buyer_name[0] : 'B'}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{lead.buyer_name || 'Anonymous Buyer'}</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-primary" /> {lead.phone || '+91 98765 43210'}
                    </p>
                  </div>
                </div>

                <div className="bg-muted/20 p-3 rounded-xl border border-border text-sm text-foreground">
                  <span className="font-semibold block text-xs text-muted-foreground mb-1">Inquired Property:</span>
                  <div className="font-bold">{lead.property_title || lead.properties?.title || 'Property in Indore'}</div>
                  <div className="text-xs text-muted-foreground mt-1 flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-primary" /> {lead.locality || lead.properties?.localities?.name || 'Indore'}
                    <span>•</span>
                    <span className="font-bold text-foreground">₹ {lead.price || lead.properties?.price || '0'}</span>
                  </div>
                </div>

                {lead.message && (
                  <p className="text-sm text-muted-foreground italic bg-card p-3 rounded-lg border border-border">
                    "{lead.message}"
                  </p>
                )}
              </div>

              {/* Lead Management Actions */}
              <div className="flex lg:flex-col items-center justify-center gap-3 shrink-0 lg:border-l lg:border-border lg:pl-6">
                <a
                  href={`https://wa.me/${lead.phone?.replace(/\D/g, '')}?text=Hi ${lead.buyer_name}, thank you for inquiring about ${lead.property_title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors px-6"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Lead</span>
                </a>

                <select className="w-full border border-border rounded-xl px-3 py-2.5 bg-background text-xs font-semibold text-foreground">
                  <option value="NEW">Status: New</option>
                  <option value="CONTACTED">Status: Contacted</option>
                  <option value="QUALIFIED">Status: Qualified</option>
                  <option value="VISIT_SCHEDULED">Status: Visit Scheduled</option>
                  <option value="CLOSED">Status: Closed</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
