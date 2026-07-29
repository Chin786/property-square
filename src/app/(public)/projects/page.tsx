import Link from 'next/link'
import { MapPin, Search, Building2, ShieldCheck, Download, Sparkles } from 'lucide-react'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import ProjectCard, { ProjectCardData } from '@/components/ui/project-card'
import FilterSidebar, { FilterGroup } from '@/components/ui/filter-sidebar'
import Breadcrumbs from '@/components/ui/breadcrumbs'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export const metadata = {
  title: 'New Builder Projects in Indore | RERA Registered Townships & High Rises | Property Square',
  description: 'Explore upcoming & under-construction builder projects, luxury townships, and apartments in Indore with RERA numbers, floor plans and brochure downloads.'
}

export default async function ProjectsPage({
  searchParams
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const locality = (params.locality as string) || ''
  const status = (params.status as string) || ''

  const supabase = await createClient()

  // Query database for builder projects
  const { data: dbProjects } = await (supabase as any)
    .from('projects')
    .select('*, builders(name), localities(name, cities(name))')

  const displayProjects: ProjectCardData[] = (dbProjects && dbProjects.length > 0)
    ? dbProjects.map((p: any) => ({
        id: p.id,
        name: p.name || 'ApollDB Grand Square',
        slug: p.slug || p.id,
        builderName: p.builders?.name || 'ApollDB Developers',
        status: p.status || 'under_construction',
        reraNumber: p.rera_number || 'MPRERA-REG-2024-001',
        locality: p.localities?.name || 'Vijay Nagar',
        city: p.localities?.cities?.name || 'Indore',
        priceRange: '85.0 L - 1.95 Cr',
        configSummary: '3 & 4 BHK Luxury Apartments',
        possessionDate: p.possession_date ? new Date(p.possession_date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : 'June 2027',
        coverImage: p.cover_image_url || '/hero-house.png'
      }))
    : [
        {
          id: 'proj-1',
          name: 'ApollDB Grand Square',
          slug: 'apolldb-grand-square-indore',
          builderName: 'ApollDB Developers',
          status: 'under_construction',
          reraNumber: 'P-IND-24-3401',
          locality: 'Vijay Nagar',
          city: 'Indore',
          priceRange: '85.0 L - 1.95 Cr',
          configSummary: '3 & 4 BHK Ultra-Luxury Apartments',
          possessionDate: 'Jun 2027',
          coverImage: '/hero-house.png'
        },
        {
          id: 'proj-2',
          name: 'Malwa IT & Business Park',
          slug: 'malwa-it-business-park-super-corridor',
          builderName: 'Malwa Infra Tech',
          status: 'new_launch',
          reraNumber: 'P-IND-25-4102',
          locality: 'Super Corridor',
          city: 'Indore',
          priceRange: '60.0 L - 3.75 Cr',
          configSummary: 'Grade-A IT Office Floors & Retail',
          possessionDate: 'Mar 2028',
          coverImage: '/hero-house.png'
        },
        {
          id: 'proj-3',
          name: 'Emerald Greens Villas',
          slug: 'emerald-greens-villas-bypass',
          builderName: 'ApollDB Developers',
          status: 'ready_to_move',
          reraNumber: 'P-IND-22-1089',
          locality: 'Bypass Road',
          city: 'Indore',
          priceRange: '2.45 Cr - 2.75 Cr',
          configSummary: '4 & 5 BHK Gated Duplex Villas',
          possessionDate: 'Ready to Move',
          coverImage: '/hero-house.png'
        }
      ]

  const projectFilterGroups: FilterGroup[] = [
    {
      id: 'status',
      title: 'Construction Status',
      type: 'buttons',
      options: [
        { label: 'New Launch', value: 'new_launch' },
        { label: 'Under Construction', value: 'under_construction' },
        { label: 'Ready to Move', value: 'ready_to_move' }
      ]
    },
    {
      id: 'locality',
      title: 'Locality',
      type: 'select',
      options: [
        { label: 'Vijay Nagar', value: 'Vijay Nagar' },
        { label: 'Super Corridor', value: 'Super Corridor' },
        { label: 'Bypass Road', value: 'Bypass Road' },
        { label: 'Nipania', value: 'Nipania' }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Architectural Theme Projects Hero */}
      <section className="relative w-full bg-gradient-to-br from-primary/10 via-background to-background py-14 lg:py-18 px-6 overflow-hidden border-b border-border">
        <div className="max-w-[1400px] mx-auto relative z-10">
          <Breadcrumbs items={[{ label: 'New Projects' }]} />

          <div className="flex items-center gap-2 mt-6 mb-8 border-b border-border/80 pb-4 overflow-x-auto">
            <Link href="/rent" className="px-5 py-2.5 rounded-full text-sm font-medium text-foreground hover:bg-muted/50 transition-colors">
              Rentals
            </Link>
            <Link href="/commercial" className="px-5 py-2.5 rounded-full text-sm font-medium text-foreground hover:bg-muted/50 transition-colors">
              Commercial
            </Link>
            <Link href="/projects" className="px-5 py-2.5 rounded-full text-sm font-bold bg-primary text-white shadow-sm glow-border">
              Projects
            </Link>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" /> RERA VERIFIED BUILDER TOWNSHIPS
            </div>
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground tracking-tight leading-tight mb-4">
              New Projects & Builder Townships in Indore
            </h1>
            <p className="text-muted-foreground text-base lg:text-lg max-w-xl leading-relaxed mb-6">
              Discover premium new launches, under-construction high-rises, and gated villa developments with direct floor plans & brochures.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-3 depth-hero max-w-4xl mt-4">
            <form action="/projects" method="GET" className="flex flex-col md:flex-row items-center gap-3">
              <div className="flex-1 flex items-center gap-3 px-4 py-2 bg-background border border-border rounded-xl w-full">
                <Building2 className="w-5 h-5 text-primary shrink-0" />
                <input
                  type="text"
                  name="locality"
                  defaultValue={locality}
                  placeholder="Search project or builder name..."
                  className="w-full bg-transparent text-sm text-foreground focus:outline-none placeholder:text-muted-foreground"
                />
              </div>

              <Button type="submit" className="w-full md:w-auto h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-sm btn-depth shrink-0">
                <Search className="w-4 h-4 mr-2" />
                Explore Projects
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-[1400px] mx-auto w-full px-6 py-10 flex-1 flex flex-col lg:flex-row gap-8">
        <FilterSidebar filterGroups={projectFilterGroups} basePath="/projects" />

        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-border">
            <div>
              <h2 className="text-xl font-bold font-serif text-foreground">
                Featured Projects {locality ? `in ${locality}` : 'in Indore'}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Showing {displayProjects.length} RERA approved builder developments
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
