import Image from 'next/image'
import Link from 'next/link'
import { MapPin, MessageSquare, Phone, Building2, Clock, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default async function UserInquiriesPage() {
  const supabase = await createClient()

  // Query user inquiries
  const { data: userInquiries } = await supabase
    .from('inquiries')
    .select('*, properties(*, localities(name))')

  const list = (userInquiries && userInquiries.length > 0) ? userInquiries : [
    {
      id: 'inq-1',
      title: '3 BHK Modern Luxury Apartment in Vijay Nagar',
      locality: 'Vijay Nagar',
      price: '85,00,000',
      seller_name: 'Ramesh Sharma (Owner)',
      seller_phone: '+91 98765 43210',
      submitted_at: '29 July 2026',
      status: 'Submitted',
      message: 'Interested in a weekend site visit.'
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
              <Building2 className="w-5 h-5 text-muted-foreground" />
              Saved Properties
            </Link>

            <Link 
              href="/account/inquiries" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-medium text-sm"
            >
              <MessageSquare className="w-5 h-5" />
              My Enquiries
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">My Enquiries</h2>
            <p className="text-muted-foreground mt-1">Track responses to your property enquiries and contact sellers directly.</p>
          </div>
        </div>

        {/* List */}
        <div className="space-y-6">
          {list.map((item: any) => (
            <div key={item.id} className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 px-3 py-0.5 rounded-full text-xs font-bold uppercase">
                    {item.status}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Sent on {item.submitted_at}
                  </span>
                </div>

                <h3 className="font-bold text-xl text-foreground font-serif">
                  {item.title || item.properties?.title}
                </h3>

                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-primary" /> {item.locality || item.properties?.localities?.name || 'Indore'}
                  <span className="ml-2 font-bold text-foreground">₹ {item.price || item.properties?.price}</span>
                </p>

                <div className="bg-muted/20 p-4 rounded-xl border border-border text-sm">
                  <span className="text-xs text-muted-foreground block font-semibold mb-1">Your Message:</span>
                  <p className="text-foreground italic font-medium">"{item.message}"</p>
                </div>
              </div>

              {/* Contact Seller Action */}
              <div className="flex lg:flex-col items-center justify-center gap-3 shrink-0 lg:border-l lg:border-border lg:pl-6">
                <a
                  href={`https://wa.me/919876543210?text=Hi, following up on my enquiry for ${item.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors px-6"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Follow Up via WhatsApp</span>
                </a>

                <Link href={`/property/${item.slug || item.properties?.id || 'demo-1'}`}>
                  <Button variant="outline" className="w-full border-border">
                    View Property
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
