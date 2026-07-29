import Link from 'next/link'
import { MapPin, Phone, Mail, ShieldCheck, Heart } from 'lucide-react'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="bg-[#1A1E1B] text-[#E5E0D5] pt-16 pb-12 border-t border-[#2D342E]">
      <div className="max-w-7xl mx-auto px-8">
        {/* Top Grid: Brand & Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#2D342E]">
          {/* Brand & Description */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-serif text-3xl font-bold text-[#F5F0E7]">
              Property Square <span className="text-[#B69A63]">Indore</span>
            </h2>
            <p className="text-sm text-[#A0A8A2] max-w-sm leading-relaxed">
              Indore’s premier real estate discovery marketplace. Connecting buyers, tenants, owners, and developers with verified properties across Madhya Pradesh and India.
            </p>
            <div className="pt-2 flex items-center gap-4">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0E4A3B] hover:bg-[#0E4A3B]/90 text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Column 1: Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-lg text-[#F5F0E7] mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#A0A8A2]">
              <li><Link href="/search?purpose=sale" className="hover:text-white transition-colors">Properties for Sale</Link></li>
              <li><Link href="/rent" className="hover:text-white transition-colors">Properties for Rent</Link></li>
              <li><Link href="/commercial" className="hover:text-white transition-colors">Commercial Spaces</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">New Projects</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/account/post-property" className="hover:text-white transition-colors">Post Property Free</Link></li>
            </ul>
          </div>

          {/* Column 2: Popular Localities */}
          <div>
            <h3 className="font-serif font-bold text-lg text-[#F5F0E7] mb-4">Indore Localities</h3>
            <ul className="space-y-2.5 text-sm text-[#A0A8A2]">
              <li><Link href="/search?locality=Vijay Nagar" className="hover:text-white transition-colors">Vijay Nagar</Link></li>
              <li><Link href="/search?locality=Palasia" className="hover:text-white transition-colors">Palasia</Link></li>
              <li><Link href="/search?locality=Super Corridor" className="hover:text-white transition-colors">Super Corridor</Link></li>
              <li><Link href="/search?locality=Bhawarkua" className="hover:text-white transition-colors">Bhawarkua</Link></li>
              <li><Link href="/search?locality=Bypass Road" className="hover:text-white transition-colors">Bypass Road</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact & Company */}
          <div>
            <h3 className="font-serif font-bold text-lg text-[#F5F0E7] mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-[#A0A8A2]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B69A63] shrink-0 mt-0.5" />
                <span>AB Road, Vijay Nagar, Indore, M.P. 452010</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B69A63] shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B69A63] shrink-0" />
                <span>contact@propertysquareindore.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Section: Popular Search Tags (Square Yards style) */}
        <div className="py-10 border-b border-[#2D342E]">
          <h4 className="text-xs font-bold text-[#B69A63] uppercase tracking-wider mb-4">Popular Real Estate Searches</h4>
          <div className="flex flex-wrap gap-2 text-xs text-[#A0A8A2]">
            <Link href="/search?locality=Vijay Nagar" className="bg-[#232924] hover:bg-[#2D342E] px-3 py-1.5 rounded-md transition-colors">Flats for Sale in Vijay Nagar</Link>
            <Link href="/search?locality=Palasia" className="bg-[#232924] hover:bg-[#2D342E] px-3 py-1.5 rounded-md transition-colors">Luxury Apartments in Palasia</Link>
            <Link href="/search?locality=Super Corridor" className="bg-[#232924] hover:bg-[#2D342E] px-3 py-1.5 rounded-md transition-colors">Plots in Super Corridor Indore</Link>
            <Link href="/search?locality=Bypass Road" className="bg-[#232924] hover:bg-[#2D342E] px-3 py-1.5 rounded-md transition-colors">4 BHK Villas on Bypass Road</Link>
            <Link href="/search?purpose=rent" className="bg-[#232924] hover:bg-[#2D342E] px-3 py-1.5 rounded-md transition-colors">Furnished Flats for Rent in Indore</Link>
            <Link href="/search?category=commercial" className="bg-[#232924] hover:bg-[#2D342E] px-3 py-1.5 rounded-md transition-colors">Commercial Offices in Bhawarkua</Link>
          </div>
        </div>

        {/* Bottom Section: Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#7A837C]">
          <p>&copy; {new Date().getFullYear()} Property Square Indore. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#A0A8A2] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#A0A8A2] transition-colors">Terms of Service</Link>
            <Link href="/disclaimer" className="hover:text-[#A0A8A2] transition-colors">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
