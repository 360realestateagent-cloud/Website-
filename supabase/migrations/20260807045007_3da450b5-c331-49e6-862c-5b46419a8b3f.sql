DROP POLICY IF EXISTS "happy customers admin write" ON storage.objects;
CREATE POLICY "happy customers admin write" ON storage.objects
  FOR ALL TO authenticated
  USING (bucket_id = 'happy-customers' AND public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (bucket_id = 'happy-customers' AND public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "happy customers authed read" ON storage.objects;
CREATE POLICY "happy customers authed read" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'happy-customers');