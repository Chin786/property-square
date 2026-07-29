import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { 
  Building2, 
  Heart, 
  MessageSquare, 
  Calendar, 
  Plus, 
  LogOut, 
  User,
  ShieldCheck
} from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  // In production, uncomment to enforce auth:
  // if (!user) {
  //   redirect('/login')
  // }

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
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
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary font-medium text-sm"
            >
              <Building2 className="w-5 h-5" />
              Overview
            </Link>
            <Link 
              href="/account/my-properties" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Building2 className="w-5 h-5 text-muted-foreground" />
              My Properties
            </Link>
            <Link 
              href="/account/saved" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Heart className="w-5 h-5 text-muted-foreground" />
              Saved Properties
            </Link>
            <Link 
              href="/account/inquiries" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <MessageSquare className="w-5 h-5 text-muted-foreground" />
              My Enquiries
            </Link>
            <Link 
              href="/account/visits" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Calendar className="w-5 h-5 text-muted-foreground" />
              Site Visits
            </Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-border mt-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              {user?.phone ? user.phone.slice(-2) : 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-foreground truncate">
                {user?.phone || '+91 98765 43210'}
              </p>
              <p className="text-xs text-muted-foreground capitalize">
                User / Owner
              </p>
            </div>
          </div>
          <form action="/auth/signout" method="post">
            <Button variant="outline" className="w-full justify-start text-muted-foreground hover:text-destructive border-border">
              <LogOut className="w-4 h-4 mr-2" />
              Log Out
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Welcome Back</h2>
            <p className="text-muted-foreground mt-1">Manage your properties, saved listings, and lead enquiries.</p>
          </div>
          <Link href="/account/post-property">
            <Button className="bg-primary hover:bg-primary/90 text-white gap-2 h-11 px-6 rounded-lg font-medium">
              <Plus className="w-5 h-5" />
              Post New Property
            </Button>
          </Link>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-card border border-border p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-3">
              <span className="text-sm font-medium">My Properties</span>
              <Building2 className="w-5 h-5 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-2">Active or draft listings</p>
          </div>

          <div className="bg-card border border-border p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-3">
              <span className="text-sm font-medium">Saved Properties</span>
              <Heart className="w-5 h-5 text-rose-500" />
            </div>
            <div className="text-3xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-2">Shortlisted homes</p>
          </div>

          <div className="bg-card border border-border p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-3">
              <span className="text-sm font-medium">Enquiries</span>
              <MessageSquare className="w-5 h-5 text-amber-500" />
            </div>
            <div className="text-3xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-2">Inbound seller leads</p>
          </div>

          <div className="bg-card border border-border p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-3">
              <span className="text-sm font-medium">Site Visits</span>
              <Calendar className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-3xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-2">Upcoming appointments</p>
          </div>
        </div>

        {/* Empty State / Getting Started Banner */}
        <div className="bg-card border border-border rounded-xl p-8 text-center max-w-xl mx-auto my-12">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">No Active Listings Yet</h3>
          <p className="text-muted-foreground text-sm mb-6">
            Are you looking to sell or rent out your property in Indore? Post your listing for free and reach verified buyers.
          </p>
          <Link href="/account/post-property">
            <Button className="bg-primary hover:bg-primary/90 text-white font-medium px-8 h-11 rounded-lg">
              Post Property Now
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
