// ============================================================
// YORU JAPAN — Global TypeScript Types
// ============================================================

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

// ------ USER ------------------------------------------------
export interface User {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  phone?: string
  nationality?: string
  role: 'user' | 'admin'
  created_at: string
  updated_at: string
}

// ------ DESTINATION -----------------------------------------
export interface Destination {
  id: string
  slug: string
  name: string
  name_ja: string          // Japanese name e.g. 東京
  region: string
  description: string
  short_description: string
  cover_image: string
  gallery: string[]
  highlights: string[]
  best_season: string
  avg_temp: string
  language: string
  currency: string
  timezone: string
  is_featured: boolean
  created_at: string
  updated_at: string
}

// ------ TOUR ------------------------------------------------
export interface Tour {
  id: string
  destination_id: string
  destination?: Destination
  title: string
  slug: string
  description: string
  short_description: string
  cover_image: string
  gallery: string[]
  duration_days: number
  duration_label: string
  max_group_size: number
  difficulty: 'easy' | 'moderate' | 'challenging'
  category: TourCategory
  price_per_person: number
  price_note: string
  original_price?: number
  included: string[]
  excluded: string[]
  itinerary: ItineraryDay[]
  highlights: string[]
  meeting_point: string
  is_featured: boolean
  is_active: boolean
  rating: number
  review_count: number
  created_at: string
  updated_at: string
}

export type TourCategory =
  | 'cultural'
  | 'adventure'
  | 'culinary'
  | 'nature'
  | 'city'
  | 'seasonal'
  | 'luxury'
  | 'photography'

export interface ItineraryDay {
  day: number
  title: string
  description: string
  activities: string[]
  meals: ('breakfast' | 'lunch' | 'dinner')[]
  accommodation?: string
}

// ------ BOOKING ---------------------------------------------
export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'cancelled'
  | 'completed'
  | 'refunded'

export interface Booking {
  id: string
  user_id: string
  user?: User
  tour_id?: string
  tour_slug?: string
  tour?: Tour
  departure?: {
    id: string
    starts_at: string
    timezone: string
    status: 'available' | 'sold_out' | 'closed' | 'cancelled'
  }
  booking_reference: string
  status: BookingStatus
  travel_date: string
  traveler_count: number
  total_price: number
  travelers: TravelerInfo[]
  special_requests?: string
  payment_status: 'pending' | 'paid' | 'refunded'
  created_at: string
  updated_at: string
}

export interface TravelerInfo {
  full_name: string
  passport_number: string
  nationality: string
  date_of_birth: string
}

// ------ REVIEW ----------------------------------------------
export interface Review {
  id: string
  user_id: string
  user?: User
  tour_id: string
  tour?: Tour
  booking_id: string
  rating: number             // 1–5
  title: string
  comment: string
  images?: string[]
  is_verified: boolean
  created_at: string
}

// ------ FAVORITE --------------------------------------------
export interface Favorite {
  id: string
  user_id: string
  destination_id?: string
  tour_id?: string
  destination?: Destination
  tour?: Tour
  created_at: string
}

// ------ UI HELPERS ------------------------------------------
export interface SelectOption {
  label: string
  value: string
}

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  page: number
  per_page: number
  total_pages: number
}

export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

// ------ BOOKING FORM STEPS ----------------------------------
export interface BookingFormData {
  // Step 1: Package
  tour_id: string
  travel_date: string
  traveler_count: number

  // Step 2: Traveler Info
  travelers: TravelerInfo[]
  special_requests?: string

  // Step 3: Contact
  contact_name: string
  contact_email: string
  contact_phone: string

  // Step 4: Payment (mock)
  payment_method: 'card' | 'bank_transfer'
}

// ------ ANALYTICS (Admin) -----------------------------------
export interface AnalyticsCard {
  label: string
  value: number | string
  change: number          // percentage vs last period
  trend: 'up' | 'down' | 'neutral'
}

export interface BookingAnalytics {
  total_bookings: number
  total_revenue: number
  active_users: number
  popular_destinations: { name: string; count: number }[]
  monthly_revenue: { month: string; revenue: number }[]
}
