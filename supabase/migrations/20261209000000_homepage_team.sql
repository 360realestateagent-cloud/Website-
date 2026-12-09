ALTER TABLE public.agents
  ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 100;

INSERT INTO public.agents (id, name, role_title, photo_url, sort_order)
SELECT seed.id::uuid, seed.name, seed.role_title, seed.photo_url, seed.sort_order
FROM (VALUES
  ('294eddf9-27cc-48b4-bf9e-e162ed6a73c1', 'Nuwan Gunasekaa', 'Managing Director/CEO', '/agent-images/agent-1-grey-suit.png', 10),
  ('294eddf9-27cc-48b4-bf9e-e162ed6a73c2', 'Prof. Menaka Kodisinghe', 'Consultant', '/agent-images/prof-menaka-kodisinghe.jpeg', 20),
  ('294eddf9-27cc-48b4-bf9e-e162ed6a73c3', 'Salani Gunasinha', 'Customer Care Executive', '/agent-images/agent-3-white-shirt.png', 30),
  ('294eddf9-27cc-48b4-bf9e-e162ed6a73c4', 'Salani Gunasinha', 'Customer Care Executive', '/agent-images/agent-4-blue-outfit.png', 40)
) AS seed(id, name, role_title, photo_url, sort_order)
WHERE NOT EXISTS (
  SELECT 1 FROM public.agents AS existing
  WHERE lower(btrim(existing.name)) = lower(seed.name)
    AND (seed.sort_order < 30 OR existing.photo_url = seed.photo_url)
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('agent-photos', 'agent-photos', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Admin uploads agent photos" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'agent-photos' AND public.has_role(auth.uid(), 'admin'));

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'agents'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.agents;
  END IF;
END $$;
