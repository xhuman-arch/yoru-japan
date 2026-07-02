'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Play, ChevronDown, MapPin, Calendar, Users } from 'lucide-react'
import { stats, tourCategories, testimonials, destinations, tours } from '@/data'
import { TourCard, DestinationCard, SectionHeading, RatingStars } from '@/components/shared'
import { formatPrice } from '@/lib/utils'

// ── HERO SECTION ─────────────────────────────────────────────
export function HeroSection() {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const y      = useTransform(scrollYProgress, [0, 0.3], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0])
  const [destination, setDestination] = useState('')
  const [travelDate, setTravelDate] = useState('')
  const [travelers, setTravelers] = useState(2)
  const [minimumDate, setMinimumDate] = useState('')

  useEffect(() => {
    const now = new Date()
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    setMinimumDate(localDate.toISOString().slice(0, 10))
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with parallax */}
      <motion.div style={{ y: reduceMotion ? 0 : y }} className="absolute inset-0 z-0">
        <Image
          src="/images/cities/japan-hero-2026.webp"
          alt="Tokyo at night"
          fill
          priority
          className="object-cover scale-110"
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-yoru-black/60 via-yoru-black/30 to-yoru-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-yoru-black/80 via-transparent to-yoru-black/40" />
      </motion.div>

      {/* Scan line overlay */}
      <div className="absolute inset-0 z-10 scan-overlay pointer-events-none" />

      {/* Animated neon orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-yoru-blue/5 blur-[100px] animate-glow-pulse z-10" />
      <div className="absolute bottom-1/3 left-1/3 w-64 h-64 rounded-full bg-yoru-purple/8 blur-[80px] animate-glow-pulse z-10" style={{ animationDelay: '1.5s' }} />

      {/* Hero content */}
      <motion.div style={{ opacity }} className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 pt-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-px w-8 bg-yoru-blue" />
            <span className="text-xs tracking-[0.4em] uppercase text-yoru-blue">
              Premium Japan Travel
            </span>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.85 }}
            action="/tours"
            className="mt-8 grid sm:grid-cols-[1fr_1fr_120px_auto] gap-2 p-2 rounded-2xl glass border border-yoru-border max-w-3xl"
          >
            <label className="relative"><MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-yoru-blue"/><select name="destination" value={destination} onChange={e=>setDestination(e.target.value)} className="w-full pl-9 pr-3 py-3 rounded-xl bg-yoru-card text-white text-sm"><option value="">Anywhere in Japan</option>{destinations.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label className="relative"><Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-yoru-blue"/><input name="date" type="date" value={travelDate} min={minimumDate || undefined} onChange={e=>setTravelDate(e.target.value)} className="w-full pl-9 pr-3 py-3 rounded-xl bg-yoru-card text-white text-sm [color-scheme:dark]"/></label>
            <label className="relative"><Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-yoru-blue"/><select name="travelers" value={travelers} onChange={e=>setTravelers(Number(e.target.value))} className="w-full pl-9 pr-2 py-3 rounded-xl bg-yoru-card text-white text-sm">{Array.from({length:12},(_,i)=>i+1).map(value=><option key={value} value={value}>{value}</option>)}</select></label>
            <button className="px-6 py-3 rounded-xl bg-yoru-blue text-yoru-black font-medium text-sm">Search</button>
          </motion.form>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl text-white leading-none mb-6"
          >
            Japan
            <br />
            <span className="gradient-text-neon">After Dark</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="text-lg lg:text-xl text-yoru-text-secondary max-w-xl leading-relaxed mb-10"
          >
            Cinematic travel experiences across Tokyo, Kyoto, Osaka and beyond — curated for those who travel to feel, not just see.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/tours"
              className="group flex items-center gap-3 px-8 py-4 rounded-full bg-yoru-blue text-yoru-black font-medium hover:shadow-neon-blue transition-all duration-300"
            >
              Explore Tours
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/about" className="flex items-center gap-3 text-white hover:text-yoru-blue transition-colors" aria-label="Discover the Yoru Japan story">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                <Play size={16} className="ml-0.5" />
              </div>
              <span className="text-sm">Watch story</span>
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="flex flex-wrap gap-8 mt-16 pt-16 border-t border-yoru-border/50"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl text-white">
                  {new Intl.NumberFormat('en-US').format(stat.value)}{stat.suffix}
                </p>
                <p className="text-xs text-yoru-text-muted tracking-wide mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-yoru-text-muted"
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  )
}

// ── FEATURED DESTINATIONS ────────────────────────────────────
export function FeaturedDestinations() {
  const featured = destinations.filter(d => d.is_featured)

  return (
    <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
      <div className="flex items-end justify-between mb-12">
        <SectionHeading
          label="Destinations"
          title="Where will you go?"
          className="text-left"
        />
        <Link href="/destinations" className="hidden md:flex items-center gap-2 text-sm text-yoru-blue hover:gap-3 transition-all">
          All destinations <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Large featured card */}
        <div className="col-span-2 row-span-2">
          <DestinationCard destination={featured[0]} index={0} />
        </div>
        {/* Smaller cards */}
        {featured.slice(1).map((dest, i) => (
          <DestinationCard key={dest.id} destination={dest} index={i + 1} />
        ))}
        {/* More destinations teaser */}
        <Link
          href="/destinations"
          className="group relative aspect-[3/4] rounded-2xl glass border border-yoru-border flex flex-col items-center justify-center gap-3 hover:border-yoru-blue/30 transition-all"
        >
          <span className="font-display text-4xl text-yoru-text-muted group-hover:text-yoru-blue transition-colors">
            +{destinations.length - 3}
          </span>
          <span className="text-xs text-yoru-text-muted tracking-widest uppercase">
            More cities
          </span>
        </Link>
      </div>
    </section>
  )
}

// ── FEATURED TOURS ────────────────────────────────────────────
export function FeaturedTours() {
  const featured = tours.filter(t => t.is_featured).slice(0, 3)

  return (
    <section className="py-24 bg-yoru-charcoal">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <SectionHeading
            label="Popular Tours"
            title="Curated experiences"
            className="text-left"
          />
          <Link href="/tours" className="hidden md:flex items-center gap-2 text-sm text-yoru-blue hover:gap-3 transition-all">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((tour, i) => (
            <TourCard key={tour.id} tour={tour} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CATEGORIES ────────────────────────────────────────────────
export function TourCategories() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
      <SectionHeading
        label="Travel Styles"
        title="Find your experience"
        subtitle="From ancient temple trails to powder ski slopes — every journey through Japan begins with a feeling."
        className="mb-14"
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {tourCategories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              href={`/tours?category=${cat.id}`}
              className="group flex flex-col items-center gap-3 p-6 rounded-2xl glass border border-yoru-border hover:border-yoru-blue/40 hover:shadow-neon-blue transition-all duration-300 text-center"
            >
              <span className="text-3xl">{cat.icon}</span>
              <div>
                <p className="font-medium text-white text-sm group-hover:text-yoru-blue transition-colors">
                  {cat.label}
                </p>
                <p className="text-xs text-yoru-text-muted mt-1 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ── TESTIMONIALS ─────────────────────────────────────────────
export function Testimonials() {
  return (
    <section className="py-24 bg-yoru-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Reviews"
          title="Voices from the journey"
          className="mb-14"
        />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass border border-yoru-border rounded-2xl p-6"
            >
              <RatingStars rating={t.rating} />
              <p className="mt-4 text-yoru-text-secondary text-sm leading-relaxed line-clamp-4">
                "{t.comment}"
              </p>
              <div className="mt-5 pt-5 border-t border-yoru-border flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-yoru-muted overflow-hidden">
                  <Image src={t.avatar} alt={t.name} width={36} height={36} className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{t.name}</p>
                  <p className="text-xs text-yoru-text-muted">{t.nationality}</p>
                </div>
                <span className="ml-auto text-xs text-yoru-blue">{t.tour}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CTA SECTION ───────────────────────────────────────────────
export function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <Image
        src="/images/cities/kyoto-2026.webp"
        alt="Kyoto at night"
        fill
        className="object-cover opacity-30"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-yoru-black via-yoru-black/60 to-yoru-black" />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-6">
          Begin your journey
        </p>
        <h2 className="font-display text-5xl lg:text-7xl text-white mb-6">
          Japan is waiting
          <br />
          <span className="gradient-text-neon">for you</span>
        </h2>
        <p className="text-yoru-text-secondary mb-10 max-w-xl mx-auto">
          Join 12,000+ travelers who've discovered Japan through Yoru's curated experiences.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/tours"
            className="px-8 py-4 rounded-full bg-yoru-blue text-yoru-black font-medium hover:shadow-neon-blue transition-all"
          >
            Browse All Tours
          </Link>
          <Link
            href="/auth/register"
            className="px-8 py-4 rounded-full glass text-white hover:border-glow-blue transition-all"
          >
            Create Account
          </Link>
        </div>
      </div>
    </section>
  )
}
