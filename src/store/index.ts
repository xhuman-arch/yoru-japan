import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, BookingFormData } from '@/types'

// ── AUTH STORE ───────────────────────────────────────────────
interface AuthState {
  user: User | null
  isLoading: boolean
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  clearUser: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  clearUser: () => set({ user: null }),
}))

// ── BOOKING STORE ────────────────────────────────────────────
interface BookingState {
  step: number
  formData: Partial<BookingFormData>
  setStep: (step: number) => void
  nextStep: () => void
  prevStep: () => void
  updateFormData: (data: Partial<BookingFormData>) => void
  resetBooking: () => void
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      step: 1,
      formData: {},
      setStep: (step) => set({ step }),
      nextStep: () => set((s) => ({ step: Math.min(s.step + 1, 4) })),
      prevStep: () => set((s) => ({ step: Math.max(s.step - 1, 1) })),
      updateFormData: (data) =>
        set((s) => ({ formData: { ...s.formData, ...data } })),
      resetBooking: () => set({ step: 1, formData: {} }),
    }),
    { name: 'yoru-booking' }
  )
)

// ── UI STORE ─────────────────────────────────────────────────
interface UIState {
  mobileNavOpen: boolean
  searchOpen: boolean
  setMobileNavOpen: (open: boolean) => void
  setSearchOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  mobileNavOpen: false,
  searchOpen: false,
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
}))
