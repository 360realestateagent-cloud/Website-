REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM anon, public;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;

DROP POLICY "inquiries public insert" ON public.inquiries;
CREATE POLICY "inquiries public insert" ON public.inquiries FOR INSERT
WITH CHECK (
  char_length(name) BETWEEN 1 AND 100
  AND char_length(email) BETWEEN 3 AND 255
  AND char_length(message) BETWEEN 1 AND 2000
  AND (phone IS NULL OR char_length(phone) <= 30)
  AND status = 'new'
  AND reply IS NULL
);

DROP POLICY "messages public insert" ON public.contact_messages;
CREATE POLICY "messages public insert" ON public.contact_messages FOR INSERT
WITH CHECK (
  char_length(name) BETWEEN 1 AND 100
  AND char_length(email) BETWEEN 3 AND 255
  AND char_length(message) BETWEEN 1 AND 2000
  AND (subject IS NULL OR char_length(subject) <= 150)
  AND is_read = false
  AND is_archived = false
);

DROP POLICY "reviews public insert" ON public.reviews;
CREATE POLICY "reviews public insert" ON public.reviews FOR INSERT
WITH CHECK (
  char_length(name) BETWEEN 1 AND 100
  AND char_length(content) BETWEEN 1 AND 1500
  AND rating BETWEEN 1 AND 5
  AND approved = false
  AND featured = false
);