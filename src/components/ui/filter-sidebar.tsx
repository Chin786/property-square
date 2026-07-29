'use client'

import { useState } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { SlidersHorizontal, X, RotateCcw, Check, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export interface FilterOption {
  label: string
  value: string
}

export interface FilterGroup {
  id: string
  title: string
  type: 'select' | 'checkbox' | 'radio' | 'buttons'
  options: FilterOption[]
}

interface FilterSidebarProps {
  filterGroups: FilterGroup[]
  basePath: string
  isOpenMobile?: boolean
  onCloseMobile?: () => void
}

export default function FilterSidebar({
  filterGroups,
  basePath,
  isOpenMobile = false,
  onCloseMobile
}: FilterSidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [localFilters, setLocalFilters] = useState<{ [key: string]: string }>({
    locality: searchParams.get('locality') || '',
    category: searchParams.get('category') || '',
    bhk: searchParams.get('bhk') || '',
    tenant_preference: searchParams.get('tenant_preference') || '',
    furnishing: searchParams.get('furnishing') || '',
    price_max: searchParams.get('price_max') || '',
    status: searchParams.get('status') || '',
  })

  const handleChange = (key: string, value: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? '' : value
    }))
  }

  const handleApply = () => {
    const params = new URLSearchParams()
    Object.entries(localFilters).forEach(([key, val]) => {
      if (val) params.set(key, val)
    })

    const queryString = params.toString()
    const targetUrl = queryString ? `${basePath}?${queryString}` : basePath
    router.push(targetUrl)
    if (onCloseMobile) onCloseMobile()
  }

  const handleClear = () => {
    setLocalFilters({
      locality: '',
      category: '',
      bhk: '',
      tenant_preference: '',
      furnishing: '',
      price_max: '',
      status: '',
    })
    router.push(basePath)
    if (onCloseMobile) onCloseMobile()
  }

  const activeFilterCount = Object.values(localFilters).filter(Boolean).length

  const filterContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="flex items-center gap-2 font-bold text-base text-foreground font-serif">
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          <span>Filter Properties</span>
          {activeFilterCount > 0 && (
            <span className="bg-primary text-white text-xs px-2 py-0.5 rounded-full font-sans font-bold">
              {activeFilterCount}
            </span>
          )}
        </div>

        {activeFilterCount > 0 && (
          <button
            onClick={handleClear}
            className="text-xs text-primary font-semibold hover:underline flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* Render Groups */}
      {filterGroups.map((group) => (
        <div key={group.id} className="space-y-2.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {group.title}
          </label>

          {group.type === 'select' && (
            <select
              value={localFilters[group.id] || ''}
              onChange={(e) => handleChange(group.id, e.target.value)}
              className="w-full border border-border rounded-xl px-3 py-2 bg-background text-xs font-medium text-foreground focus:ring-1 focus:ring-primary"
            >
              <option value="">All {group.title}</option>
              {group.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}

          {group.type === 'buttons' && (
            <div className="flex flex-wrap gap-2">
              {group.options.map((opt) => {
                const selected = localFilters[group.id] === opt.value
                return (
                  <button
                    key={opt.value}
                    onClick={() => handleChange(group.id, opt.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      selected
                        ? 'bg-primary text-white border-primary shadow-sm font-bold'
                        : 'border-border bg-background text-foreground hover:border-primary/50'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
          )}

          {group.type === 'checkbox' && (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {group.options.map((opt) => {
                const selected = localFilters[group.id] === opt.value
                return (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2 text-xs text-foreground cursor-pointer select-none hover:text-primary"
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => handleChange(group.id, opt.value)}
                      className="rounded border-border text-primary focus:ring-primary w-4 h-4"
                    />
                    <span>{opt.label}</span>
                  </label>
                )
              })}
            </div>
          )}
        </div>
      ))}

      {/* Action CTA */}
      <div className="pt-4 border-t border-border flex items-center gap-2">
        <Button
          onClick={handleApply}
          className="w-full h-10 bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-bold btn-depth"
        >
          Apply Filters
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sticky Panel */}
      <aside className="hidden lg:block w-72 bg-card border border-border p-6 rounded-2xl h-fit shrink-0 depth-elevated">
        {filterContent}
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-background/95 backdrop-blur-md animate-in slide-in-from-bottom duration-300">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <span className="font-serif font-bold text-lg text-foreground">Filter Options</span>
            <button onClick={onCloseMobile} className="p-2 rounded-lg border border-border">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 p-6 overflow-y-auto">{filterContent}</div>
        </div>
      )}
    </>
  )
}
