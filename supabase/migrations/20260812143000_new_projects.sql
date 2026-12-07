CREATE TABLE IF NOT EXISTS public.new_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text,
  developer text,
  project_type text NOT NULL CHECK (project_type IN ('Apartment','Villa','Townhouse','Land','Commercial','Mixed Development')),
  status text NOT NULL DEFAULT 'Upcoming' CHECK (status IN ('Upcoming','Launching Soon','Under Construction','Completed')),
  location text,
  district text,
  city text,
  address text,
  price_from numeric(14,2),
  price_to numeric(14,2),
  currency text NOT NULL DEFAULT 'LKR',
  completion_date date,
  total_units integer,
  available_units integer,
  featured_image text,
  images text[] NOT NULL DEFAULT '{}',
  amenities text[] NOT NULL DEFAULT '{}',
  latitude numeric(10,7),
  longitude numeric(10,7),
  agent_id uuid REFERENCES public.agents(id) ON DELETE SET NULL,
  featured boolean NOT NULL DEFAULT false,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS new_projects_public_idx ON public.new_projects (published, featured, created_at DESC);
CREATE INDEX IF NOT EXISTS new_projects_location_idx ON public.new_projects (district, city);
ALTER TABLE public.new_projects ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.new_projects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.new_projects TO authenticated;
CREATE POLICY "new projects public read" ON public.new_projects FOR SELECT USING (published = true);
CREATE POLICY "new projects admin manage" ON public.new_projects FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER new_projects_updated BEFORE UPDATE ON public.new_projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE IF NOT EXISTS public.project_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.new_projects(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.project_images TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.project_images TO authenticated;
CREATE POLICY "project images public read" ON public.project_images FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.new_projects p WHERE p.id = project_id AND p.published = true)
);
CREATE POLICY "project images admin manage" ON public.project_images FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

INSERT INTO storage.buckets (id, name, public) VALUES ('project-images','project-images',true)
ON CONFLICT (id) DO UPDATE SET public = true;
CREATE POLICY "project storage public read" ON storage.objects FOR SELECT USING (bucket_id = 'project-images');
CREATE POLICY "project storage admin manage" ON storage.objects FOR ALL TO authenticated
  USING (bucket_id = 'project-images' AND public.has_role(auth.uid(), 'admin'))
  WITH CHECK (bucket_id = 'project-images' AND public.has_role(auth.uid(), 'admin'));
