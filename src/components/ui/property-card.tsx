'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, ShieldCheck, Heart, Layers, IndianRupee, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTilt } from '@/hooks/use-tilt'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export interface PropertyCardData {
  id: string
  title: string
  locality: string
  city?: string
  price: string
  priceRaw?: number
  area: number
  bhk?: number | null
  purpose: 'sale' | 'rent' | 'lease'
  category: string
  isVerified?: boolean
  image?: string
  slug: string
  // Rental specific
  deposit?: string
  maintenance?: string
  tenantPreference?: string
  // Commercial specific
  pricePerSqft?: string
  suitableFor?: string[]
}

interface PropertyCardProps {
  property: PropertyCardData
  variant?: 'grid' | 'list'
  module?: 'sale' | 'rent' | 'commercial'
}

export default function PropertyCard({ property, variant = 'grid', module = 'sale' }: PropertyCardProps) {
  const [isSaved, setIsSaved] = useState(false)
  const [isCompared, setIsCompared] = useState(false)

  // Disable tilt for list view mode
  const tiltRef = useTilt<HTMLDivElement>({ maxDegree: 2.5, disabled: variant === 'list' })

  const getDetailPath = () => {
    if (module === 'rent' || property.purpose === 'rent') return `/rent/property/${property.slug || property.id}`
    if (module === 'commercial') return `/commercial/property/${property.slug || property.id}`
    return `/property/${property.slug || property.id}`
  }

  return (
    // Outer Wrapper: Handles box shadow elevation and hover lift
    <div className={`depth-card depth-card-hover rounded-2xl border border-border bg-card overflow-hidden group ${
      variant === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col'
    }`}>
      {/* Inner Tilt Wrapper: Handles pointer-based perspective tilt */}
      <div ref={tiltRef} className="w-full flex-1 flex flex-col justify-between">
        
        {/* Image Layer */}
        <div className={`relative overflow-hidden bg-muted ${
          variant === 'list' ? 'sm:w-64 aspect-[16/10] sm:aspect-auto shrink-0' : 'aspect-[16/10]'
        }`}>
          <Image
            src={property.image || '/hero-house.png'}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Verified Badge */}
          {property.isVerified && (
            <div className="absolute top-3 left-3 glass-badge px-3 py-1 rounded-md text-[11px] font-bold text-primary flex items-center gap-1 shadow-sm z-10">
              <ShieldCheck className="w-3.5 h-3.5" />
              VERIFIED
            </div>
          )}

          {/* Purpose Badge */}
          <div className="absolute bottom-3 left-3 bg-foreground/80 backdrop-blur-sm text-white px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider z-10">
            FOR {property.purpose}
          </div>

          {/* Save Heart Action */}
          <button
            onClick={() => setIsSaved(!isSaved)}
            aria-label="Save Property"
            className="absolute top-3 right-3 glass-badge p-2 rounded-full text-foreground hover:text-rose-600 transition-colors shadow-sm z-10"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-600 text-rose-600' : ''}`} />
          </button>
        </div>

        {/* Content Layer */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
              <span className="capitalize font-medium">{property.category.replace('_', ' ')}</span>
              {property.tenantPreference && (
                <span className="bg-primary/10 text-primary px-2 py-0.5 rounded font-semibold capitalize">
                  {property.tenantPreference.replace('_', ' ')}
                </span>
              )}
            </div>

            <h3 className="font-bold text-base text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-1 font-serif">
              {property.title}
            </h3>

            <p className="text-xs text-muted-foreground flex items-center gap-1 mb-3">
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>{property.locality}, {property.city || 'Indore'}</span>
            </p>
          </div>

          {/* Pricing & Specs */}
          <div className="pt-3 border-t border-border mt-auto">
            <div className="flex items-baseline justify-between mb-3">
              <div>
                <div className="text-lg font-bold text-foreground flex items-center gap-0.5">
                  <IndianRupee className="w-4 h-4 text-primary" />
                  <span>{property.price}</span>
                  {property.purpose === 'rent' && <span className="text-xs text-muted-foreground font-normal">/mo</span>}
                </div>
                {property.deposit && (
                  <div className="text-[11px] text-muted-foreground">Dep: ₹{property.deposit}</div>
                )}
              </div>

              <div className="text-right text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">{property.area}</span> sqft
                {property.bhk ? ` • ${property.bhk} BHK` : ''}
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex items-center gap-2 pt-2 border-t border-border/50">
              <a
                href={`https://wa.me/919876543210?text=Hi, I am interested in: ${property.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-9 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors btn-depth"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>

              <Link href={getDetailPath()} className="flex-1">
                <Button size="sm" className="w-full h-9 bg-primary hover:bg-primary/90 text-white rounded-lg text-xs font-semibold gap-1 btn-depth">
                  <span>Details</span>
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
