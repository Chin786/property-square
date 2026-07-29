'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Building2, ShieldCheck, Download, Calendar, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTilt } from '@/hooks/use-tilt'

export interface ProjectCardData {
  id: string
  name: string
  slug: string
  builderName: string
  status: 'new_launch' | 'upcoming' | 'under_construction' | 'ready_to_move' | 'completed'
  reraNumber?: string
  locality: string
  city?: string
  priceRange: string
  configSummary: string
  possessionDate?: string
  coverImage?: string
}

interface ProjectCardProps {
  project: ProjectCardData
  onDownloadBrochure?: (projectId: string, projectName: string) => void
}

export default function ProjectCard({ project, onDownloadBrochure }: ProjectCardProps) {
  const tiltRef = useTilt<HTMLDivElement>({ maxDegree: 2.5 })

  const getStatusBadge = () => {
    switch (project.status) {
      case 'new_launch':
        return <span className="bg-amber-500 text-white px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">NEW LAUNCH</span>
      case 'under_construction':
        return <span className="bg-blue-600 text-white px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">UNDER CONSTRUCTION</span>
      case 'ready_to_move':
        return <span className="bg-emerald-600 text-white px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">READY TO MOVE</span>
      default:
        return <span className="bg-foreground/80 text-white px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">{project.status.replace('_', ' ')}</span>
    }
  }

  return (
    <div className="depth-card depth-card-hover rounded-2xl border border-border bg-card overflow-hidden group flex flex-col justify-between">
      <div ref={tiltRef} className="w-full flex-1 flex flex-col justify-between">
        
        {/* Cover Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <Image
            src={project.coverImage || '/hero-house.png'}
            alt={project.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Status Badge */}
          <div className="absolute top-3 left-3 z-10">
            {getStatusBadge()}
          </div>

          {/* RERA Badge */}
          {project.reraNumber && (
            <div className="absolute bottom-3 left-3 glass-badge px-2.5 py-1 rounded-md text-[10px] font-bold text-primary flex items-center gap-1 shadow-sm z-10">
              <ShieldCheck className="w-3.5 h-3.5" />
              RERA APPROVED
            </div>
          )}
        </div>

        {/* Info Content */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="text-xs text-muted-foreground font-semibold flex items-center gap-1.5 mb-1">
              <Building2 className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>{project.builderName}</span>
            </div>

            <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-1 font-serif">
              {project.name}
            </h3>

            <p className="text-xs text-muted-foreground flex items-center gap-1 mb-3">
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>{project.locality}, {project.city || 'Indore'}</span>
            </p>

            <div className="bg-muted/20 border border-border/60 rounded-xl p-3 mb-4 space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Configs:</span>
                <span className="font-bold text-foreground">{project.configSummary}</span>
              </div>
              {project.possessionDate && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Possession:</span>
                  <span className="font-semibold text-primary">{project.possessionDate}</span>
                </div>
              )}
            </div>
          </div>

          {/* Price & CTAs */}
          <div className="pt-3 border-t border-border mt-auto">
            <div className="flex items-baseline justify-between mb-3">
              <div>
                <span className="text-[11px] text-muted-foreground block">Starting Price</span>
                <span className="text-lg font-bold text-foreground">₹ {project.priceRange}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDownloadBrochure?.(project.id, project.name)}
                className="flex-1 h-9 border-border text-foreground hover:bg-muted/30 rounded-lg text-xs font-semibold gap-1 btn-depth"
              >
                <Download className="w-3.5 h-3.5 text-primary" />
                <span>Brochure</span>
              </Button>

              <Link href={`/projects/${project.slug}`} className="flex-1">
                <Button size="sm" className="w-full h-9 bg-primary hover:bg-primary/90 text-white rounded-lg text-xs font-semibold gap-1 btn-depth">
                  <span>View Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
