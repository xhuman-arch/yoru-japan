-- Yoru Japan Phase 1: live departures, inventory, and payment-safe bookings
-- Run after supabase-schema.sql in the Supabase SQL Editor.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.departures (
  id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tour_slug             TEXT NOT NULL,
  starts_at             TIMESTAMPTZ NOT NULL,
  timezone              TEXT NOT NULL DEFAULT 'Asia/Tokyo',
  capacity              INTEGER NOT NULL CHECK (capacity > 0),
  reserved_count        INTEGER NOT NULL DEFAULT 0 CHECK (reserved_count >= 0),
  price_per_person_cents INTEGER NOT NULL CHECK (price_per_person_cents >= 0),
  currency              TEXT NOT NULL DEFAULT 'USD' CHECK (char_length(currency) = 3),
  status                TEXT NOT NULL DEFAULT 'available'
                        CHECK (status IN ('available','sold_out','closed','cancelled')),
  sales_close_at        TIMESTAMPTZ,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (tour_slug, starts_at),
  CHECK (reserved_count <= capacity)
);

ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS tour_slug TEXT,
  ADD COLUMN IF NOT EXISTS departure_id UUID REFERENCES public.departures(id) ON DELETE RESTRICT,
  ADD COLUMN IF NOT EXISTS contact_name TEXT,
  ADD COLUMN IF NOT EXISTS contact_email TEXT,
  ADD COLUMN IF NOT EXISTS contact_phone TEXT,
  ADD COLUMN IF NOT EXISTS currency TEXT NOT NULL DEFAULT 'USD',
  ADD COLUMN IF NOT EXISTS unit_price_cents INTEGER,
  ADD COLUMN IF NOT EXISTS total_price_cents INTEGER,
  ADD COLUMN IF NOT EXISTS stripe_checkout_session_id TEXT,
  ADD COLUMN IF NOT EXISTS stripe_payment_intent_id TEXT,
  ADD COLUMN IF NOT EXISTS checkout_expires_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS confirmed_at TIMESTAMPTZ;

ALTER TABLE public.bookings ALTER COLUMN tour_id DROP NOT NULL;

ALTER TABLE public.bookings DROP CONSTRAINT IF EXISTS bookings_status_check;
ALTER TABLE public.bookings ADD CONSTRAINT bookings_status_check
  CHECK (status IN ('draft','pending_payment','confirmed','cancelled','completed','refunded','expired'));

ALTER TABLE public.bookings DROP CONSTRAINT IF EXISTS bookings_payment_status_check;
ALTER TABLE public.bookings ADD CONSTRAINT bookings_payment_status_check
  CHECK (payment_status IN ('unpaid','pending','paid','failed','refunded'));

CREATE UNIQUE INDEX IF NOT EXISTS idx_bookings_checkout_session
  ON public.bookings(stripe_checkout_session_id)
  WHERE stripe_checkout_session_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_bookings_payment_intent
  ON public.bookings(stripe_payment_intent_id)
  WHERE stripe_payment_intent_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_departures_lookup
  ON public.departures(tour_slug, starts_at, status);
CREATE INDEX IF NOT EXISTS idx_bookings_departure
  ON public.bookings(departure_id);

ALTER TABLE public.departures ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read available departures" ON public.departures;
CREATE POLICY "Public read available departures"
  ON public.departures FOR SELECT
  USING (status IN ('available','sold_out') AND starts_at > NOW());

-- Booking creation and payment state changes are server-only in Phase 1.
DROP POLICY IF EXISTS "Users create bookings" ON public.bookings;
DROP POLICY IF EXISTS "Users cancel own bookings" ON public.bookings;

CREATE OR REPLACE FUNCTION public.reserve_departure_capacity(
  p_departure_id UUID,
  p_traveler_count INTEGER
) RETURNS public.departures
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  departure public.departures;
BEGIN
  IF p_traveler_count <= 0 THEN
    RAISE EXCEPTION 'Traveler count must be positive';
  END IF;

  UPDATE public.departures
  SET reserved_count = reserved_count + p_traveler_count,
      status = CASE
        WHEN reserved_count + p_traveler_count >= capacity THEN 'sold_out'
        ELSE status
      END,
      updated_at = NOW()
  WHERE id = p_departure_id
    AND status = 'available'
    AND starts_at > NOW()
    AND (sales_close_at IS NULL OR sales_close_at > NOW())
    AND reserved_count + p_traveler_count <= capacity
  RETURNING * INTO departure;

  IF departure.id IS NULL THEN
    RAISE EXCEPTION 'Departure is unavailable or does not have enough capacity';
  END IF;
  RETURN departure;
END;
$$;

CREATE OR REPLACE FUNCTION public.release_departure_capacity(
  p_departure_id UUID,
  p_traveler_count INTEGER
) RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.departures
  SET reserved_count = GREATEST(0, reserved_count - p_traveler_count),
      status = CASE WHEN status = 'sold_out' THEN 'available' ELSE status END,
      updated_at = NOW()
  WHERE id = p_departure_id;
END;
$$;

REVOKE ALL ON FUNCTION public.reserve_departure_capacity(UUID, INTEGER) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.release_departure_capacity(UUID, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.reserve_departure_capacity(UUID, INTEGER) TO service_role;
GRANT EXECUTE ON FUNCTION public.release_departure_capacity(UUID, INTEGER) TO service_role;

DROP TRIGGER IF EXISTS set_departures_updated_at ON public.departures;
CREATE TRIGGER set_departures_updated_at
  BEFORE UPDATE ON public.departures
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Development inventory: weekly departures for the next 12 weeks.
-- Replace these generated slots with supplier-managed inventory before production.
WITH catalog(tour_slug, capacity, price_cents, start_hour) AS (
  VALUES
    ('tokyo-after-dark', 8, 10500, 18),
    ('tokyo-temples-traditional-arts', 8, 13800, 9),
    ('ancient-kyoto-temples-tea', 10, 149000, 9),
    ('kyoto-golden-hour-photography', 6, 42000, 6),
    ('osaka-culinary-deep-dive', 8, 62000, 10),
    ('osaka-castle-samurai-history', 10, 11000, 9),
    ('hokkaido-powder-onsen', 8, 289000, 8),
    ('hokkaido-lavender-flower-season', 10, 59000, 8),
    ('okinawa-kerama-marine-experience', 8, 76000, 8),
    ('okinawa-ryukyu-kingdom-craft', 10, 33000, 9)
), weeks AS (
  SELECT generate_series(1, 12) AS week_number
)
INSERT INTO public.departures (
  tour_slug, starts_at, capacity, price_per_person_cents, currency, sales_close_at
)
SELECT
  catalog.tour_slug,
  (date_trunc('week', NOW() AT TIME ZONE 'Asia/Tokyo')
    + (weeks.week_number || ' weeks')::INTERVAL
    + INTERVAL '5 days'
    + (catalog.start_hour || ' hours')::INTERVAL) AT TIME ZONE 'Asia/Tokyo',
  catalog.capacity,
  catalog.price_cents,
  'USD',
  (date_trunc('week', NOW() AT TIME ZONE 'Asia/Tokyo')
    + (weeks.week_number || ' weeks')::INTERVAL
    + INTERVAL '4 days') AT TIME ZONE 'Asia/Tokyo'
FROM catalog CROSS JOIN weeks
ON CONFLICT (tour_slug, starts_at) DO NOTHING;
