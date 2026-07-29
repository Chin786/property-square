import Image from 'next/image'
import Link from 'next/link'
import { MapPin, IndianRupee, Home as HomeIcon, ShieldCheck, Users, CalendarCheck, Search, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

import Footer from '@/components/layout/footer'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Wrapper */}
      <div className="relative w-full h-[750px] lg:h-[800px] overflow-hidden flex flex-col">
        {/* Background Image (Right Side) */}
        <div className="absolute inset-0 z-0 w-full h-full flex justify-end">
          <div className="w-full md:w-[55%] h-full relative">
            <Image 
              src="/hero-house.png"
              alt="Modern House in Indore"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* SVG Curve overlay */}
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="absolute top-0 left-0 w-full h-full z-10 pointer-events-none hidden md:block">
          {/* Main ivory background shape */}
          <path d="M0,0 H800 C1050,300 450,600 950,900 H0 Z" fill="var(--background)" />
          {/* Brass accent curve */}
          <path d="M800,0 C1050,300 450,600 950,900" fill="none" stroke="var(--accent)" strokeWidth="2" opacity="0.8" transform="translate(-20, 0)" />
        </svg>
        
        {/* Mobile background mask (since SVG curve is hidden on small screens) */}
        <div className="absolute inset-0 z-10 bg-background/85 md:hidden pointer-events-none" />

        {/* Foreground Content */}
        <div className="relative z-20 flex-1 flex flex-col h-full w-full">
          {/* Header */}
          <header className="flex items-center justify-between px-6 py-6 w-full max-w-[1400px] mx-auto">
            <h1 className="font-serif text-[26px] font-bold text-primary">
              Property Square <span className="text-foreground">Indore</span>
            </h1>
            
            <nav className="hidden lg:flex items-center gap-8 text-foreground font-medium text-[15px]">
              <Link href="/buy" className="hover:text-primary transition-colors">Buy</Link>
              <Link href="/rent" className="hover:text-primary transition-colors">Rent</Link>
              <Link href="/commercial" className="hover:text-primary transition-colors">Commercial</Link>
              <Link href="/projects" className="hover:text-primary transition-colors">Projects</Link>
              <Link href="/about" className="hover:text-primary transition-colors">About</Link>
              <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/5 hover:text-primary px-6 h-10 border-2 bg-transparent">
                <WhatsAppIcon className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </nav>
          </header>

          {/* Hero Content */}
          <main className="flex-1 flex flex-col justify-center px-6 lg:px-12 max-w-[1400px] mx-auto w-full -mt-10">
            <div className="max-w-[600px]">
              <h2 className="font-serif text-[56px] lg:text-[72px] leading-[1.05] text-foreground tracking-tight">
                Find the right <br/>
                property in Indore
              </h2>
              <div className="w-16 h-[3px] bg-accent mt-8 mb-6" />
              <p className="text-[17px] lg:text-[19px] text-muted-foreground max-w-[450px] leading-[1.6] mb-8">
                Verified homes, plots and commercial spaces, selected by local experts.
              </p>
              
              <Button variant="outline" className="rounded-xl border-primary text-primary hover:bg-primary/5 hover:text-primary px-8 h-[52px] text-[16px] font-medium border-2 bg-background w-fit">
                <WhatsAppIcon className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </div>
          </main>

          {/* Floating Bottom Section positioned exactly at the bottom of the hero wrapper */}
          <div className="px-6 pb-10 max-w-[1400px] mx-auto w-full relative z-30">
            {/* Search Bar Container */}
            <div className="bg-white rounded-[16px] shadow-2xl p-2.5 flex flex-col lg:flex-row items-center max-w-[1100px]">
              {/* Toggle */}
              <div className="flex border border-border rounded-[10px] overflow-hidden shrink-0 w-full lg:w-auto h-12 m-1.5">
                <button className="flex-1 lg:w-[100px] bg-primary text-white font-medium text-[15px] transition-colors h-full">
                  Buy
                </button>
                <button className="flex-1 lg:w-[100px] bg-white text-foreground font-medium text-[15px] hover:bg-muted/30 transition-colors h-full">
                  Rent
                </button>
              </div>
              
              {/* Divider */}
              <div className="w-full lg:w-px h-px lg:h-10 bg-border mx-2 my-2 lg:my-0" />
              
              {/* Filters */}
              <div className="flex-1 flex flex-col sm:flex-row w-full divide-y sm:divide-y-0 sm:divide-x divide-border">
                <button className="flex-1 flex items-center justify-between px-5 py-4 sm:py-0 h-[60px] hover:bg-muted/5 transition-colors bg-white">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="w-[18px] h-[18px]" strokeWidth={1.5} />
                    <span className="text-[15px] whitespace-nowrap">Area</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground ml-2" />
                </button>
                
                <button className="flex-1 flex items-center justify-between px-5 py-4 sm:py-0 h-[60px] hover:bg-muted/5 transition-colors bg-white">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <IndianRupee className="w-[18px] h-[18px]" strokeWidth={1.5} />
                    <span className="text-[15px] whitespace-nowrap">Budget</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground ml-2" />
                </button>
                
                <button className="flex-1 flex items-center justify-between px-5 py-4 sm:py-0 h-[60px] hover:bg-muted/5 transition-colors bg-white rounded-r-lg">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <HomeIcon className="w-[18px] h-[18px]" strokeWidth={1.5} />
                    <span className="text-[15px] whitespace-nowrap">Property Type</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground ml-2" />
                </button>
              </div>
              
              {/* Search Action */}
              <div className="w-full lg:w-auto shrink-0 p-1.5 mt-2 lg:mt-0">
                <Button className="w-full lg:w-auto h-[52px] px-8 rounded-[10px] bg-primary hover:bg-primary/90 text-white text-[15px] font-semibold">
                  Search Properties
                </Button>
              </div>
            </div>
            
            {/* Feature highlights below search bar */}
            <div className="flex flex-wrap items-center gap-6 md:gap-10 mt-8 pl-2">
              <div className="flex items-center gap-2.5 text-foreground font-medium text-[15px]">
                <ShieldCheck className="w-5 h-5 text-primary" strokeWidth={2} />
                Verified Listings
              </div>
              <div className="hidden md:block w-px h-6 bg-accent/40" />
              <div className="flex items-center gap-2.5 text-foreground font-medium text-[15px]">
                <Users className="w-5 h-5 text-primary" strokeWidth={2} />
                Local Indore Experts
              </div>
              <div className="hidden md:block w-px h-6 bg-accent/40" />
              <div className="flex items-center gap-2.5 text-foreground font-medium text-[15px]">
                <CalendarCheck className="w-5 h-5 text-primary" strokeWidth={2} />
                Site Visits
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- Square Yards Inspired Sections Below Hero --- */}
      
      {/* Featured Properties Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Featured Properties in Indore</h2>
              <p className="text-muted-foreground">Handpicked verified properties by our local experts.</p>
            </div>
            <Link href="/projects" className="text-primary font-medium hover:underline hidden sm:block">
              See all properties &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 bg-white cursor-pointer">
                <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                  <Image 
                    src="/hero-house.png" 
                    alt="Property placeholder" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-xs font-bold text-primary">
                    VERIFIED
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg text-foreground mb-1">Luxury Villa in Vijay Nagar</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mb-4">
                    <MapPin className="w-3.5 h-3.5" /> Vijay Nagar, Indore
                  </p>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-border">
                    <div className="font-bold text-xl text-foreground">₹ 2.5 Cr</div>
                    <div className="text-sm text-muted-foreground">4 BHK • 3500 sqft</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Localities Section */}
      <section className="py-20 px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-3">Explore Top Localities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Discover properties in Indore's most sought-after neighborhoods.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {['Vijay Nagar', 'Palasia', 'Bhawarkua', 'Super Corridor', 'Nipania', 'Bypass Road'].map((locality) => (
              <Link href={`/search?locality=${locality}`} key={locality} className="bg-white p-6 rounded-xl border border-border text-center hover:border-primary hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/10 transition-colors">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{locality}</h3>
                <p className="text-xs text-muted-foreground">120+ Properties</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
