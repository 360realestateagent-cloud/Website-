ALTER TABLE public.blog_posts
  ADD COLUMN IF NOT EXISTS author text,
  ADD COLUMN IF NOT EXISTS featured boolean NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS blog_posts_published_idx
  ON public.blog_posts (published, published_at DESC, created_at DESC);