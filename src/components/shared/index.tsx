'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Star, Clock, Users, Heart, ArrowRight, MapPin } from 'lucide-react'
import { cn, formatPrice, discountPercent } from '@/lib/utils'
import type { Tour, Destination } from '@/types'

// ── TOUR CARD ────────────────────────────────────────────────
interface TourCardProps {
  tour: Tour
  index?: number
  onFavorite?: (id: string) => void
  isFavorited?: boolean
}

export function TourCard({ tour, index = 0, onFavorite, isFavorited }: TourCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="group relative bg-yoru-card border border-yoru-border rounded-2xl overflow-hidden hover:border-yoru-blue/30 hover:shadow-neon-blue transition-all duration-500"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={tour.cover_image}
          alt={tour.title}
          fill
          quality={90}
          priority={index < 3}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-yoru-card via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {tour.is_featured && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-medium tracking-wider uppercase bg-yoru-blue text-yoru-black">
              Featured
            </span>
          )}
          {tour.original_price && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-yoru-pink/90 text-white">
              -{discountPercent(tour.original_price, tour.price_per_person)}%
            </span>
          )}
        </div>

        {/* Favorite button */}
        {onFavorite && (
          <button
            onClick={(e) => { e.preventDefault(); onFavorite(tour.id) }}
            className="absolute top-3 right-3 p-2 rounded-full glass transition-all hover:scale-110"
          >
            <Heart
              size={16}
              className={cn(
                'transition-colors',
                isFavorited ? 'fill-yoru-pink text-yoru-pink' : 'text-white'
              )}
            />
          </button>
        )}
      </div>

      {/* Content */}
      <Link href={`/tours/${tour.slug}`} className="block p-5">
        <div className="flex items-center gap-2 mb-2">
          <MapPin size={12} className="text-yoru-blue" />
          <span className="text-xs text-yoru-text-secondary capitalize">
            {tour.category} · {tour.destination?.name ?? ''}
          </span>
        </div>

        <h3 className="font-display text-lg text-white mb-3 group-hover:text-yoru-blue transition-colors line-clamp-2">
          {tour.title}
        </h3>

        <p className="text-sm text-yoru-text-secondary line-clamp-2 mb-4">
          {tour.short_description}
        </p>

        <div className="flex items-center gap-4 text-xs text-yoru-text-muted mb-4">
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span>{tour.duration_label}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={12} />
            <span>Max {tour.max_group_size}</span>
          </div>
          <div className="flex items-center gap-1 ml-auto">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            <span className="text-white">{tour.rating}</span>
            <span>({tour.review_count})</span>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            {tour.original_price && (
              <span className="text-xs text-yoru-text-muted line-through block">
                {formatPrice(tour.original_price)}
              </span>
            )}
            <span className="text-[10px] uppercase tracking-wide text-yoru-text-muted block">From</span>
            <span className="text-xl font-display text-yoru-blue">
              {formatPrice(tour.price_per_person)}
            </span>
            <span className="text-xs text-yoru-text-muted"> / person</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-yoru-blue group-hover:gap-2 transition-all">
            <span>Explore</span>
            <ArrowRight size={12} />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

// ── DESTINATION CARD ─────────────────────────────────────────
interface DestinationCardProps {
  destination: Destination
  index?: number
}

export function DestinationCard({ destination, index = 0 }: DestinationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
    >
      <Link
        href={`/destinations/${destination.slug}`}
        className="group relative block aspect-[3/4] rounded-2xl overflow-hidden"
      >
        <Image
          src={destination.cover_image}
          alt={destination.name}
          fill
          quality={90}
          priority={index < 4}
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 40vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-yoru-black via-yoru-black/20 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="ja text-xs text-yoru-blue mb-1 tracking-widest">
            {destination.name_ja}
          </p>
          <h3 className="font-display text-2xl text-white group-hover:text-yoru-blue transition-colors">
            {destination.name}
          </h3>
          <p className="text-xs text-yoru-text-secondary mt-1">
            {destination.region}
          </p>
          <div className="mt-3 h-px bg-gradient-to-r from-yoru-blue to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </div>
      </Link>
    </motion.div>
  )
}

// ── SKELETON CARD ─────────────────────────────────────────────
export function TourCardSkeleton() {
  return (
    <div className="bg-yoru-card border border-yoru-border rounded-2xl overflow-hidden">
      <div className="aspect-[4/3] shimmer" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-24 shimmer rounded" />
        <div className="h-5 w-3/4 shimmer rounded" />
        <div className="h-3 w-full shimmer rounded" />
        <div className="h-3 w-5/6 shimmer rounded" />
        <div className="flex justify-between items-center pt-2">
          <div className="h-6 w-20 shimmer rounded" />
          <div className="h-3 w-12 shimmer rounded" />
        </div>
      </div>
    </div>
  )
}

// ── BUTTON ────────────────────────────────────────────────────
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children: React.ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-full'

  const variants = {
    primary:   'bg-yoru-blue text-yoru-black hover:shadow-neon-blue hover:scale-[1.02]',
    secondary: 'glass text-white hover:border-glow-blue',
    ghost:     'text-yoru-text-secondary hover:text-white',
    danger:    'bg-yoru-pink/10 text-yoru-pink border border-yoru-pink/30 hover:bg-yoru-pink/20',
  }

  const sizes = {
    sm:  'px-4 py-1.5 text-xs',
    md:  'px-6 py-2.5 text-sm',
    lg:  'px-8 py-3.5 text-base',
  }

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  )
}

// ── SECTION HEADING ──────────────────────────────────────────
interface SectionHeadingProps {
  label?: string
  title: string
  subtitle?: string
  className?: string
}

export function SectionHeading({ label, title, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn('text-center', className)}>
      {label && (
        <p className="text-xs font-medium tracking-[0.3em] uppercase text-yoru-blue mb-3">
          {label}
        </p>
      )}
      <h2 className="font-display text-4xl lg:text-5xl text-white mb-4">{title}</h2>
      {subtitle && (
        <p className="text-yoru-text-secondary max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}

// ── RATING STARS ─────────────────────────────────────────────
export function RatingStars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={cn(
            i < Math.round(rating)
              ? 'fill-amber-400 text-amber-400'
              : 'text-yoru-border fill-yoru-border'
          )}
        />
      ))}
    </div>
  )
}
