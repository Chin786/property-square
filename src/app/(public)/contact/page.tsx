import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Footer from '@/components/layout/footer'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card px-6 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl font-bold text-primary">
            Property Square <span className="text-foreground">Indore</span>
          </Link>
          <Link href="/">
            <Button variant="outline" className="border-border">Home</Button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-6 py-16 flex-1 space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-3">Get in Touch with Our Indore Team</h1>
          <p className="text-muted-foreground">
            Have questions about buying, renting, or listing your property in Indore? Our local real estate experts are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Details */}
          <div className="space-y-6 bg-card border border-border p-8 rounded-2xl h-fit">
            <h2 className="text-xl font-bold font-serif text-foreground">Office Address</h2>
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>AB Road, Vijay Nagar, Indore, Madhya Pradesh 452010</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="font-bold text-foreground">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>contact@propertysquareindore.com</span>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Direct Form */}
          <div className="lg:col-span-2 bg-card border border-border p-8 rounded-2xl">
            <h2 className="text-2xl font-bold font-serif text-foreground mb-6">Send Us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                  <input type="text" placeholder="Rahul Sharma" required className="w-full border border-border rounded-lg p-3 bg-background" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Mobile Number</label>
                  <input type="tel" placeholder="+91 98765 43210" required className="w-full border border-border rounded-lg p-3 bg-background" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <textarea rows={4} placeholder="Tell us how we can help you with real estate in Indore..." required className="w-full border border-border rounded-lg p-3 bg-background resize-none" />
              </div>
              <Button className="bg-primary text-white hover:bg-primary/90 h-12 px-8 rounded-xl font-semibold gap-2">
                <Send className="w-4 h-4" /> Send Message
              </Button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
