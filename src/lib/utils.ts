import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, parseISO } from 'date-fns'

// ── Tailwind class merger ────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ── Currency formatter ────────────────────────────────────────
export function formatPrice(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(amount)
}

// ── Date formatters ───────────────────────────────────────────
export function formatDate(dateStr: string, fmt = 'MMM dd, yyyy'): string {
  return format(parseISO(dateStr), fmt)
}

export function formatDateRange(start: string, end: string): string {
  return `${format(parseISO(start), 'MMM dd')} – ${format(parseISO(end), 'MMM dd, yyyy')}`
}

// ── Booking reference generator ───────────────────────────────
export function generateBookingRef(): string {
  const prefix = 'YJ'
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let result = prefix
  for (let i = 0; i < 8; i++) {
    result += chars[Math.floor(Math.random() * chars.length)]
  }
  return result
}

// ── Slug generator ────────────────────────────────────────────
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .trim()
}

// ── Truncate text ─────────────────────────────────────────────
export function truncate(str: string, length: number): string {
  return str.length > length ? `${str.slice(0, length)}…` : str
}

// ── Discount percentage ───────────────────────────────────────
export function discountPercent(original: number, current: number): number {
  return Math.round(((original - current) / original) * 100)
}

// ── Star rating array helper ──────────────────────────────────
export function ratingToStars(rating: number): boolean[] {
  return Array.from({ length: 5 }, (_, i) => i < Math.round(rating))
}

// ── Delay helper (for animations) ────────────────────────────
export const sleep = (ms: number) =>
  new Promise(resolve => setTimeout(resolve, ms))

// ── Image placeholder generator ───────────────────────────────
export function getUnsplashUrl(
  query: string,
  width = 800,
  height = 600
): string {
  return `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(query)}`
}
