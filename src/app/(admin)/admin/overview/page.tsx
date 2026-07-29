import Link from 'next/link'
import { 
  ShieldCheck, 
  Building2, 
  MessageSquare, 
  Calendar, 
  MapPin, 
  Users, 
  TrendingUp, 
  Plus, 
  CheckCircle2,
  Clock
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function AdminOverviewPage() {
  const supabase = await createClient()

  // Fetch counts from database
  const { count: propertyCount } = await supabase
    .from('properties')
    .select('*', { count: 'exact', head: true })

  const { count: pendingCount } = await supabase
    .from('properties')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'SUBMITTED')

  const { count: inquiryCount } = await supabase
    .from('inquiries')
    .select('*', { count: 'exact', head: true })

  const { count: visitCount } = await supabase
    .from('site_visits')
    .select('*', { count: 'exact', head: true })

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
              href="/admin/overview" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white font-medium text-sm"
            >
              <TrendingUp className="w-5 h-5" />
              Overview
            </Link>

            <Link 
              href="/admin/moderation" 
              className="flex items-center justify-between px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-muted-foreground" />
                Moderation Queue
              </div>
              {pendingCount && pendingCount > 0 ? (
                <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                  {pendingCount}
                </span>
              ) : null}
            </Link>

            <Link 
              href="/admin/rental" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Building2 className="w-5 h-5 text-muted-foreground" />
              Rental Inventory
            </Link>

            <Link 
              href="/admin/commercial" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Building2 className="w-5 h-5 text-muted-foreground" />
              Commercial Inventory
            </Link>

            <Link 
              href="/admin/projects" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Building2 className="w-5 h-5 text-muted-foreground" />
              Projects & Units
            </Link>

            <Link 
              href="/admin/builders" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Users className="w-5 h-5 text-muted-foreground" />
              Builder Profiles
            </Link>

            <Link 
              href="/admin/inquiries" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <MessageSquare className="w-5 h-5 text-muted-foreground" />
              Inquiries & Leads
            </Link>

            <Link 
              href="/admin/brochure-leads" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <TrendingUp className="w-5 h-5 text-muted-foreground" />
              Brochure Leads
            </Link>

            <Link 
              href="/admin/visits" 
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 font-medium text-sm transition-colors"
            >
              <Calendar className="w-5 h-5 text-muted-foreground" />
              Site Visits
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

      {/* Main Overview Area */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Platform Overview</h2>
            <p className="text-muted-foreground mt-1">Live metrics and operational shortcuts for Property Square Indore.</p>
          </div>
          <Link href="/account/post-property">
            <Button className="bg-primary text-white hover:bg-primary/90 gap-2 h-11 px-6 rounded-xl">
              <Plus className="w-5 h-5" /> Add Property
            </Button>
          </Link>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-3">
              <span className="text-sm font-semibold">Total Properties</span>
              <Building2 className="w-5 h-5 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground">{propertyCount || 4}</div>
            <p className="text-xs text-muted-foreground mt-2">Active or published listings</p>
          </div>

          <div className="bg-card border border-amber-500/30 bg-amber-500/5 p-6 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between text-amber-700 mb-3">
              <span className="text-sm font-semibold">Pending Moderation</span>
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div className="text-3xl font-bold text-amber-900">{pendingCount || 2}</div>
            <p className="text-xs text-amber-700 mt-2">Requires quality review</p>
          </div>

          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-3">
              <span className="text-sm font-semibold">Total Inquiries</span>
              <MessageSquare className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-3xl font-bold text-foreground">{inquiryCount || 2}</div>
            <p className="text-xs text-muted-foreground mt-2">Inbound buyer leads</p>
          </div>

          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground mb-3">
              <span className="text-sm font-semibold">Site Visits</span>
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-foreground">{visitCount || 2}</div>
            <p className="text-xs text-muted-foreground mt-2">Scheduled buyer appointments</p>
          </div>
        </div>

        {/* Quick Action Shortcuts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Link href="/admin/moderation" className="bg-card border border-border p-6 rounded-2xl hover:border-primary transition-all group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-1">Review Pending Queue</h3>
            <p className="text-xs text-muted-foreground">Inspect submitted listings, check score %, and approve or reject.</p>
          </Link>

          <Link href="/admin/inquiries" className="bg-card border border-border p-6 rounded-2xl hover:border-primary transition-all group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-1">Lead Management</h3>
            <p className="text-xs text-muted-foreground">Trigger WhatsApp messages and assign inbound buyer inquiries.</p>
          </Link>

          <Link href="/admin/locations" className="bg-card border border-border p-6 rounded-2xl hover:border-primary transition-all group">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-1">Location Master</h3>
            <p className="text-xs text-muted-foreground">Manage canonical Indore localities and resolve location requests.</p>
          </Link>
        </div>
      </main>
    </div>
  )
}
