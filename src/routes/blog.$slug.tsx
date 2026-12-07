import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/site/Navbar";
import { Footer, FloatingActions } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2, Facebook, Twitter, Linkedin, LinkIcon } from "lucide-react";
import {
  fetchPostBySlug,
  fetchPublishedPosts,
  formatPostDate,
  relatedPosts,
  useBlogRealtime,
  type PostRow,
} from "@/lib/blog";

const SITE = "https://aura-estate-builder.lovable.app";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => fetchPostBySlug(params.slug),
  component: BlogDetail,
  errorComponent: () => <BlogMissing message="This article could not be loaded." />,
  notFoundComponent: () => <BlogMissing message="Blog not found." />,
  head: ({ params, loaderData }) => {
    const post = loaderData as PostRow | null | undefined;
    const url = `${SITE}/blog/${params.slug}`;
    if (!post) {
      return {
        meta: [
          { title: "Blog Not Found | 360 Real Estate Agents Sri Lanka" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const t = post.seo_title || `${post.title} | 360 Real Estate Agents Sri Lanka`;
    const d = post.seo_description || post.excerpt || `Read "${post.title}" on the 360 Real Estate journal.`;
    const meta: Array<Record<string, string>> = [
      { title: t },
      { name: "description", content: d },
      { property: "og:title", content: t },
      { property: "og:description", content: d },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ];
    if (post.cover_image?.startsWith("https://")) {
      meta.push({ property: "og:image", content: post.cover_image });
      meta.push({ name: "twitter:image", content: post.cover_image });
    }
    return { meta, links: [{ rel: "canonical", href: url }] };
  },
});

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-background">
      <Navbar />
      <main className="pt-28">{children}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

function BlogMissing({ message }: { message: string }) {
  return (
    <Shell>
      <section className="section-pad">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">404</p>
          <h1 className="mt-3 text-3xl font-bold text-foreground">Blog Not Found</h1>
          <p className="mt-3 text-sm text-muted-foreground">{message}</p>
          <Button variant="gold" size="lg" className="mt-8" asChild>
            <Link to="/blog">Back to Blog</Link>
          </Button>
        </div>
      </section>
    </Shell>
  );
}

function BlogDetail() {
  const { slug } = Route.useParams();
  const initial = Route.useLoaderData() as PostRow | null;
  useBlogRealtime();

  const { data: post, isLoading } = useQuery({
    queryKey: ["public-blog-post", slug],
    queryFn: () => fetchPostBySlug(slug),
    initialData: initial ?? undefined,
  });

  const { data: all = [] } = useQuery({
    queryKey: ["public-blog-posts", "all"],
    queryFn: () => fetchPublishedPosts(),
  });

  if (isLoading && !post) {
    return (
      <Shell>
        <div className="py-32 text-center">
          <Loader2 className="mx-auto size-6 animate-spin text-gold" />
        </div>
      </Shell>
    );
  }

  if (!post) return <BlogMissing message="This article is not available or has been unpublished." />;

  const related = relatedPosts(all, post, 3);
  const shareUrl = `${SITE}/blog/${post.slug}`;

  return (
    <Shell>
      <article className="section-pad">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold">
            <ArrowLeft className="size-4" /> Back to Blog
          </Link>

          <Reveal>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              {post.category ?? "Insights"}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">{post.title}</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              {post.author ? `${post.author} · ` : ""}
              {formatPostDate(post)}
            </p>
          </Reveal>

          {post.cover_image && (
            <Reveal delay={0.05}>
              <img
                src={post.cover_image}
                alt={post.title}
                className="mt-8 aspect-16/9 w-full rounded-3xl object-cover"
              />
            </Reveal>
          )}

          {post.excerpt && <p className="mt-8 text-lg leading-relaxed text-foreground/80">{post.excerpt}</p>}
          <div className="mt-6 whitespace-pre-wrap text-base leading-relaxed text-muted-foreground">
            {post.content}
          </div>

          {post.tags?.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}

          <div className="mt-10 flex items-center gap-3 border-t border-border pt-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Share</span>
            <a
              aria-label="Share on Facebook"
              target="_blank"
              rel="noopener noreferrer"
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <Facebook className="size-4" />
            </a>
            <a
              aria-label="Share on X"
              target="_blank"
              rel="noopener noreferrer"
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
              className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <Twitter className="size-4" />
            </a>
            <a
              aria-label="Share on LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <Linkedin className="size-4" />
            </a>
            <button
              aria-label="Copy link"
              onClick={() => navigator.clipboard?.writeText(shareUrl)}
              className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <LinkIcon className="size-4" />
            </button>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-foreground">Related Articles</h2>
            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.06}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: p.slug }}
                    className="card-lift group block h-full overflow-hidden rounded-3xl border border-border bg-card"
                  >
                    <div className="aspect-16/10 overflow-hidden bg-muted">
                      {p.cover_image && (
                        <img
                          src={p.cover_image}
                          alt={p.title}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest">
                        <span className="font-semibold text-gold">{p.category ?? "Insights"}</span>
                        <span className="text-muted-foreground">{formatPostDate(p)}</span>
                      </div>
                      <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground group-hover:text-gold">
                        {p.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </article>
    </Shell>
  );
}
