CREATE TABLE IF NOT EXISTS public.happy_customers_gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  customer_name text,
  location text,
  caption text,
  sort_order integer NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.happy_customers_gallery TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.happy_customers_gallery TO authenticated;
GRANT ALL ON public.happy_customers_gallery TO service_role;

ALTER TABLE public.happy_customers_gallery ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "gallery public read" ON public.happy_customers_gallery;
CREATE POLICY "gallery public read" ON public.happy_customers_gallery
  FOR SELECT USING (published = true);

DROP POLICY IF EXISTS "gallery admin all" ON public.happy_customers_gallery;
CREATE POLICY "gallery admin all" ON public.happy_customers_gallery
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

CREATE INDEX IF NOT EXISTS happy_customers_gallery_sort_idx ON public.happy_customers_gallery (sort_order, created_at DESC);
CREATE INDEX IF NOT EXISTS happy_customers_gallery_published_idx ON public.happy_customers_gallery (published);

DROP TRIGGER IF EXISTS happy_customers_gallery_updated ON public.happy_customers_gallery;
CREATE TRIGGER happy_customers_gallery_updated
  BEFORE UPDATE ON public.happy_customers_gallery
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.happy_customers_gallery (image_url, customer_name, location, caption, sort_order, published)
SELECT * FROM (VALUES
  ('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80','Nuwan & Sanduni Perera','Colombo 05','Handover day for their new luxury apartment.',1,true),
  ('https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80','Dilhani Fernando','Negombo','Beachside villa keys handed over.',2,true),
  ('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80','Kasun Jayawardena','Ja-Ela','First home purchase completed in 3 weeks.',3,true),
  ('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80','The Silva Family','Kandy','Hill-country residence sold above asking price.',4,true),
  ('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80','Ayesha & Rizwan','Galle','Investment property secured for rental income.',5,true)
) AS v(image_url, customer_name, location, caption, sort_order, published)
WHERE NOT EXISTS (SELECT 1 FROM public.happy_customers_gallery);