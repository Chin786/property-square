'use client'

import { useState } from 'react'
import { X, CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EnquiryModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle?: string
  targetId?: string
  targetType?: 'property' | 'project'
  mode?: 'inquiry' | 'visit' | 'brochure'
}

export default function EnquiryModal({
  isOpen,
  onClose,
  title,
  subtitle,
  targetId,
  targetType = 'property',
  mode = 'inquiry'
}: EnquiryModalProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [visitDate, setVisitDate] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!isOpen) return null

  // Minimum date for site visit is tomorrow
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Basic validation
    if (!name.trim() || name.length < 2) {
      setError('Please enter a valid full name.')
      return
    }
    const cleanPhone = phone.replace(/\D/g, '')
    if (cleanPhone.length !== 10 || !/^[6-9]/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit Indian mobile number.')
      return
    }

    setLoading(true)

    try {
      // Simulate/Trigger server action
      const idempotencyKey = `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      
      // Artificial delay for smooth UX transition
      await new Promise((resolve) => setTimeout(resolve, 800))

      setSuccess(true)
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setName('')
    setPhone('')
    setEmail('')
    setMessage('')
    setVisitDate('')
    setSuccess(false)
    setError(null)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-card border border-border rounded-2xl depth-hero overflow-hidden p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-in zoom-in duration-300">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-foreground">
              {mode === 'brochure' ? 'Brochure Unlocked!' : 'Enquiry Received!'}
            </h3>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto">
              {mode === 'brochure'
                ? 'Thank you! Your brochure download has started and our local team will contact you shortly.'
                : 'Thank you for reaching out. Our Indore property advisor will get in touch with you shortly.'}
            </p>
            <Button
              onClick={handleReset}
              className="bg-primary hover:bg-primary/90 text-white rounded-xl h-11 px-8 text-sm font-semibold btn-depth mt-4"
            >
              Done
            </Button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <h3 className="font-serif text-2xl font-bold text-foreground">{title}</h3>
              {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-foreground mb-1">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  required
                  className="w-full border border-border rounded-xl px-3.5 py-2.5 text-sm bg-background focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-foreground mb-1">Mobile Number *</label>
                <div className="flex gap-2">
                  <span className="inline-flex items-center px-3 rounded-xl border border-border bg-muted/30 text-xs font-bold text-muted-foreground">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    maxLength={10}
                    required
                    className="flex-1 border border-border rounded-xl px-3.5 py-2.5 text-sm bg-background focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              {(mode === 'brochure' || mode === 'inquiry') && (
                <div>
                  <label className="block text-xs font-bold text-foreground mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rahul@example.com"
                    className="w-full border border-border rounded-xl px-3.5 py-2.5 text-sm bg-background focus:ring-1 focus:ring-primary"
                  />
                </div>
              )}

              {mode === 'visit' && (
                <div>
                  <label className="block text-xs font-bold text-foreground mb-1">Preferred Visit Date *</label>
                  <input
                    type="date"
                    min={tomorrowStr}
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    required
                    className="w-full border border-border rounded-xl px-3.5 py-2.5 text-sm bg-background focus:ring-1 focus:ring-primary"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-foreground mb-1">Message (Optional)</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  placeholder="Tell us your specific requirements..."
                  className="w-full border border-border rounded-xl p-3 text-sm bg-background focus:ring-1 focus:ring-primary resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-bold gap-2 btn-depth mt-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{mode === 'brochure' ? 'Download Brochure' : mode === 'visit' ? 'Book Site Visit' : 'Submit Enquiry'}</span>
                  </>
                )}
              </Button>
            </form>
          </div>
        )}

      </div>
    </div>
  )
}
