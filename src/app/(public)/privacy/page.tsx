import Link from 'next/link'
import Footer from '@/components/layout/footer'
import { Button } from '@/components/ui/button'

export default function PrivacyPolicyPage() {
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

      <main className="max-w-4xl mx-auto w-full px-6 py-16 flex-1 space-y-8">
        <div className="border-b border-border pb-6">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-2">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">Last updated: 29 July 2026</p>
        </div>

        <div className="space-y-6 text-foreground leading-relaxed text-sm">
          <section className="space-y-2">
            <h2 className="text-xl font-bold font-serif text-foreground">1. Information We Collect</h2>
            <p className="text-muted-foreground">
              We collect information you provide directly to us when registering an account, submitting a property listing, or inquiring about real estate in Indore. This includes your mobile number, full name, email address, property details, and location coordinates.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold font-serif text-foreground">2. How We Use Your Data</h2>
            <p className="text-muted-foreground">
              Your personal data is used solely to facilitate buyer-seller property introductions, schedule site visits, verify seller listings, and manage platform moderation. We do not sell your personal data to third-party advertisers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold font-serif text-foreground">3. Contact Masking & Protection</h2>
            <p className="text-muted-foreground">
              Owner phone numbers displayed publicly on Property Square Indore are masked to prevent spam harvesting. Contact details are shared only when an inquiry or site visit is explicitly authorized by the user.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
