'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function submitInquiryAction(formData: FormData) {
  const propertyId = formData.get('property_id') as string
  const name = formData.get('name') as string
  const phone = formData.get('phone') as string
  const message = (formData.get('message') as string) || ''
  const type = (formData.get('type') as 'contact' | 'callback' | 'whatsapp') || 'contact'
  const idempotencyKey = (formData.get('idempotency_key') as string) || `inq_${Date.now()}_${Math.random()}`

  if (!propertyId || !name || !phone) {
    return { success: false, error: 'Property ID, name, and phone number are required.' }
  }

  const cleanPhone = phone.replace(/\D/g, '')
  if (cleanPhone.length !== 10) {
    return { success: false, error: 'Please provide a valid 10-digit Indian mobile number.' }
  }

  try {
    const supabase = await createClient()
    const { data: userData } = await supabase.auth.getUser()

    const { error } = await supabase.from('inquiries').insert({
      property_id: propertyId,
      requester_id: userData.user?.id || null,
      type,
      message,
      status: 'new',
      idempotency_key: idempotencyKey
    })

    if (error) {
      if (error.code === '23505') {
        // Idempotency duplicate conflict
        return { success: true, message: 'Inquiry already received.' }
      }
      throw error
    }

    revalidatePath('/admin/inquiries')
    return { success: true, message: 'Inquiry submitted successfully.' }
  } catch (err: any) {
    console.error('Error in submitInquiryAction:', err)
    return { success: false, error: err.message || 'Failed to submit inquiry.' }
  }
}

export async function requestBrochureAction(formData: FormData) {
  const projectId = formData.get('project_id') as string
  const name = formData.get('name') as string
  const phone = formData.get('phone') as string
  const email = formData.get('email') as string
  const idempotencyKey = (formData.get('idempotency_key') as string) || `brochure_${Date.now()}_${Math.random()}`

  if (!projectId || !name || !phone || !email) {
    return { success: false, error: 'All fields are required for brochure download.' }
  }

  try {
    const supabase = await createClient()

    const { error } = await (supabase as any).from('brochure_leads').insert({
      project_id: projectId,
      name,
      phone,
      email,
      status: 'new',
      idempotency_key: idempotencyKey
    })

    if (error && error.code !== '23505') {
      throw error
    }

    revalidatePath('/admin/brochure-leads')
    return { success: true, downloadUrl: '/sample-brochure.pdf' }
  } catch (err: any) {
    console.error('Error in requestBrochureAction:', err)
    return { success: false, error: err.message || 'Failed to capture brochure lead.' }
  }
}

export async function bookSiteVisitAction(formData: FormData) {
  const propertyId = formData.get('property_id') as string
  const requestedAt = formData.get('requested_at') as string
  const notes = (formData.get('notes') as string) || ''

  if (!propertyId || !requestedAt) {
    return { success: false, error: 'Property ID and visit date are required.' }
  }

  const visitDate = new Date(requestedAt)
  if (visitDate <= new Date()) {
    return { success: false, error: 'Visit date must be in the future.' }
  }

  try {
    const supabase = await createClient()
    const { data: userData } = await supabase.auth.getUser()

    if (!userData.user) {
      return { success: false, error: 'Authentication required to book a site visit.' }
    }

    const { error } = await supabase.from('site_visits').insert({
      property_id: propertyId,
      requester_id: userData.user.id,
      requested_at: requestedAt,
      status: 'requested',
      notes
    })

    if (error) throw error

    revalidatePath('/admin/visits')
    revalidatePath('/account/visits')
    return { success: true, message: 'Site visit requested successfully.' }
  } catch (err: any) {
    console.error('Error in bookSiteVisitAction:', err)
    return { success: false, error: err.message || 'Failed to book site visit.' }
  }
}

export async function reportListingAction(formData: FormData) {
  const propertyId = formData.get('property_id') as string
  const reason = formData.get('reason') as string

  if (!propertyId || !reason || reason.length < 10) {
    return { success: false, error: 'Please provide a detailed reason for reporting this property.' }
  }

  try {
    const supabase = await createClient()
    const { data: userData } = await supabase.auth.getUser()

    const { error } = await (supabase as any).from('reported_listings').insert({
      property_id: propertyId,
      reporter_id: userData.user?.id || null,
      reason,
      status: 'pending'
    })

    if (error) throw error

    revalidatePath('/admin/reported')
    return { success: true, message: 'Report received. Our moderation team will inspect this listing.' }
  } catch (err: any) {
    console.error('Error in reportListingAction:', err)
    return { success: false, error: err.message || 'Failed to submit report.' }
  }
}
