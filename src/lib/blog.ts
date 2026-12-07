import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface PostRow {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image: string | null;
  category: string | null;
  content: string | null;
  tags: string[];
  author: string | null;
  featured: boolean;
  seo_title: string | null;
  seo_description: string | null;
  published_at: string | null;
  created_at: string;
  updated_at?: string;
}

const LIST_COLUMNS =
  "id,title,slug,excerpt,cover_image,category,content,tags,author,featured,seo_title,seo_description,published_at,created_at";

export async function fetchPublishedPosts(limit?: number): Promise<PostRow[]> {
  let q = supabase
    .from("blog_posts")
    .select(LIST_COLUMNS)
    .eq("published", true)
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });
  if (limit) q = q.limit(limit);
  const { data, error } = await q;
  if (error) throw error;
  return (data ?? []) as unknown as PostRow[];
}

export async function fetchPostBySlug(slug: string): Promise<PostRow | null> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select(LIST_COLUMNS)
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error) throw error;
  return (data ?? null) as unknown as PostRow | null;
}

export function usePublishedPosts(limit?: number) {
  useBlogRealtime();
  return useQuery({
    queryKey: ["public-blog-posts", limit ?? "all"],
    queryFn: () => fetchPublishedPosts(limit),
  });
}

export function usePostBySlug(slug: string) {
  useBlogRealtime();
  return useQuery({
    queryKey: ["public-blog-post", slug],
    queryFn: () => fetchPostBySlug(slug),
  });
}

/** Keeps public blog data in sync with admin changes. */
export function useBlogRealtime() {
  const queryClient = useQueryClient();
  useEffect(() => {
    const channel = supabase
      .channel("public-blog-posts-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "blog_posts" }, () => {
        queryClient.invalidateQueries({ queryKey: ["public-blog-posts"] });
        queryClient.invalidateQueries({ queryKey: ["public-blog-post"] });
      })
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);
}

export function formatPostDate(post: Pick<PostRow, "published_at" | "created_at">) {
  return new Date(post.published_at ?? post.created_at).toLocaleDateString("en-LK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function relatedPosts(all: PostRow[], current: PostRow, count = 3) {
  const others = all.filter((p) => p.id !== current.id);
  const same = others.filter((p) => p.category && p.category === current.category);
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, count);
}
