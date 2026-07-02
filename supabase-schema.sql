-- ============================================================
-- YORU JAPAN — Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── USERS (extends Supabase auth.users) ─────────────────────
CREATE TABLE public.users (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email           TEXT NOT NULL UNIQUE,
  full_name       TEXT NOT NULL,
  avatar_url      TEXT,
  phone           TEXT,
  nationality     TEXT,
  role            TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── DESTINATIONS ─────────────────────────────────────────────
CREATE TABLE public.destinations (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug              TEXT NOT NULL UNIQUE,
  name              TEXT NOT NULL,
  name_ja           TEXT NOT NULL,
  region            TEXT NOT NULL,
  description       TEXT NOT NULL,
  short_description TEXT NOT NULL,
  cover_image       TEXT NOT NULL,
  gallery           TEXT[] DEFAULT '{}',
  highlights        TEXT[] DEFAULT '{}',
  best_season       TEXT,
  avg_temp          TEXT,
  language          TEXT DEFAULT 'Japanese / English',
  currency          TEXT DEFAULT 'JPY',
  timezone          TEXT DEFAULT 'JST (UTC+9)',
  is_featured       BOOLEAN DEFAULT FALSE,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ── TOURS ────────────────────────────────────────────────────
CREATE TABLE public.tours (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  destination_id    UUID REFERENCES public.destinations(id) ON DELETE CASCADE,
  title             TEXT NOT NULL,
  slug              TEXT NOT NULL UNIQUE,
  description       TEXT NOT NULL,
  short_description TEXT NOT NULL,
  cover_image       TEXT NOT NULL,
  gallery           TEXT[] DEFAULT '{}',
  duration_days     INTEGER NOT NULL,
  max_group_size    INTEGER NOT NULL DEFAULT 12,
  difficulty        TEXT NOT NULL DEFAULT 'easy' CHECK (difficulty IN ('easy','moderate','challenging')),
  category          TEXT NOT NULL,
  price_per_person  NUMERIC(10,2) NOT NULL,
  original_price    NUMERIC(10,2),
  included          TEXT[] DEFAULT '{}',
  excluded          TEXT[] DEFAULT '{}',
  itinerary         JSONB DEFAULT '[]',
  highlights        TEXT[] DEFAULT '{}',
  meeting_point     TEXT,
  is_featured       BOOLEAN DEFAULT FALSE,
  is_active         BOOLEAN DEFAULT TRUE,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ── BOOKINGS ─────────────────────────────────────────────────
CREATE TABLE public.bookings (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id           UUID REFERENCES public.users(id) ON DELETE CASCADE,
  tour_id           UUID REFERENCES public.tours(id) ON DELETE RESTRICT,
  booking_reference TEXT NOT NULL UNIQUE,
  status            TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending','confirmed','cancelled','completed','refunded')),
  travel_date       DATE NOT NULL,
  traveler_count    INTEGER NOT NULL CHECK (traveler_count > 0),
  total_price       NUMERIC(10,2) NOT NULL,
  travelers         JSONB DEFAULT '[]',
  special_requests  TEXT,
  payment_status    TEXT NOT NULL DEFAULT 'pending'
                    CHECK (payment_status IN ('pending','paid','refunded')),
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ── REVIEWS ──────────────────────────────────────────────────
CREATE TABLE public.reviews (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES public.users(id) ON DELETE CASCADE,
  tour_id     UUID REFERENCES public.tours(id) ON DELETE CASCADE,
  booking_id  UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
  rating      INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  title       TEXT NOT NULL,
  comment     TEXT NOT NULL,
  images      TEXT[] DEFAULT '{}',
  is_verified BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── FAVORITES ────────────────────────────────────────────────
CREATE TABLE public.favorites (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID REFERENCES public.users(id) ON DELETE CASCADE,
  destination_id UUID REFERENCES public.destinations(id) ON DELETE CASCADE,
  tour_id        UUID REFERENCES public.tours(id) ON DELETE CASCADE,
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT favorites_has_target CHECK (
    (destination_id IS NOT NULL) OR (tour_id IS NOT NULL)
  )
);

-- ── VIEWS (for tour ratings) ──────────────────────────────────
CREATE VIEW public.tours_with_ratings AS
SELECT
  t.*,
  COALESCE(AVG(r.rating), 0)  AS rating,
  COUNT(r.id)                  AS review_count
FROM public.tours t
LEFT JOIN public.reviews r ON r.tour_id = t.id
GROUP BY t.id;

-- ── INDEXES ───────────────────────────────────────────────────
CREATE INDEX idx_tours_destination ON public.tours(destination_id);
CREATE INDEX idx_tours_category    ON public.tours(category);
CREATE INDEX idx_tours_featured    ON public.tours(is_featured) WHERE is_featured = TRUE;
CREATE INDEX idx_bookings_user     ON public.bookings(user_id);
CREATE INDEX idx_bookings_tour     ON public.bookings(tour_id);
CREATE INDEX idx_bookings_status   ON public.bookings(status);
CREATE INDEX idx_reviews_tour      ON public.reviews(tour_id);
CREATE INDEX idx_favorites_user    ON public.favorites(user_id);

-- ── ROW LEVEL SECURITY ────────────────────────────────────────
ALTER TABLE public.users       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tours        ENABLE ROW LEVEL SECURITY;

-- Users: can only read/update their own profile
CREATE POLICY "Users can view own profile"
  ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE USING (auth.uid() = id);

-- Destinations & Tours: public read
CREATE POLICY "Public read destinations"
  ON public.destinations FOR SELECT USING (TRUE);
CREATE POLICY "Public read active tours"
  ON public.tours FOR SELECT USING (is_active = TRUE);

-- Bookings: users see own, admins see all
CREATE POLICY "Users see own bookings"
  ON public.bookings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users create bookings"
  ON public.bookings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users cancel own bookings"
  ON public.bookings FOR UPDATE USING (auth.uid() = user_id);

-- Reviews: public read, auth users write own
CREATE POLICY "Public read reviews"
  ON public.reviews FOR SELECT USING (TRUE);
CREATE POLICY "Auth users write reviews"
  ON public.reviews FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Favorites: own only
CREATE POLICY "Users manage own favorites"
  ON public.favorites FOR ALL USING (auth.uid() = user_id);

-- ── TRIGGER: auto-create user profile on signup ──────────────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ── TRIGGER: updated_at timestamps ───────────────────────────
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER set_tours_updated_at
  BEFORE UPDATE ON public.tours
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER set_bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
