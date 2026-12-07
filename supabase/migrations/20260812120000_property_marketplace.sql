-- Extend the existing property model; do not create a duplicate properties table.
ALTER TABLE public.properties
  ALTER COLUMN listing_type TYPE text USING listing_type::text,
  ALTER COLUMN status TYPE text USING status::text,
  ADD COLUMN IF NOT EXISTS currency text NOT NULL DEFAULT 'LKR',
  ADD COLUMN IF NOT EXISTS area numeric,
  ADD COLUMN IF NOT EXISTS area_unit text NOT NULL DEFAULT 'sq ft',
  ADD COLUMN IF NOT EXISTS latitude numeric(10,7),
  ADD COLUMN IF NOT EXISTS longitude numeric(10,7),
  ADD COLUMN IF NOT EXISTS furnished boolean,
  ADD COLUMN IF NOT EXISTS rent_period text;

ALTER TABLE public.properties DROP CONSTRAINT IF EXISTS properties_listing_type_check;
ALTER TABLE public.properties ADD CONSTRAINT properties_listing_type_check CHECK (listing_type IN ('sale','rent','commercial'));
ALTER TABLE public.properties DROP CONSTRAINT IF EXISTS properties_status_check;
ALTER TABLE public.properties ADD CONSTRAINT properties_status_check CHECK (status IN ('draft','pending','published','approved','rejected','sold','rented','inactive'));

CREATE INDEX IF NOT EXISTS properties_marketplace_idx
  ON public.properties (listing_type, status, featured, created_at DESC);
CREATE INDEX IF NOT EXISTS properties_location_idx ON public.properties (district, city);

CREATE TABLE IF NOT EXISTS public.property_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.property_images ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.property_images TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.property_images TO authenticated;
CREATE POLICY "property images public read" ON public.property_images
  FOR SELECT USING (EXISTS (
    SELECT 1 FROM public.properties p
    WHERE p.id = property_id AND p.status IN ('approved', 'published', 'sold', 'rented')
  ));
CREATE POLICY "property images admin manage" ON public.property_images
  FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

INSERT INTO storage.buckets (id, name, public)
VALUES ('property-images', 'property-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;
CREATE POLICY "property images storage public read" ON storage.objects
  FOR SELECT USING (bucket_id = 'property-images');
CREATE POLICY "property images storage admin manage" ON storage.objects
  FOR ALL TO authenticated
  USING (bucket_id = 'property-images' AND public.has_role(auth.uid(), 'admin'))
  WITH CHECK (bucket_id = 'property-images' AND public.has_role(auth.uid(), 'admin'));

CREATE TABLE IF NOT EXISTS public.favorites (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  property_id uuid NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, property_id)
);
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, DELETE ON public.favorites TO authenticated;
CREATE POLICY "users manage own favorites" ON public.favorites FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "properties public read" ON public.properties;
CREATE POLICY "properties public read" ON public.properties FOR SELECT
  USING (status IN ('approved', 'published', 'sold', 'rented'));
