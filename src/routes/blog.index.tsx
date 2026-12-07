import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { usePublishedPosts, formatPostDate, type PostRow } from "@/lib/blog";
import { Navbar } from "@/components/site/Navbar";
import { Footer, FloatingActions } from "@/components/site/Footer";
import { Newsletter } from "@/components/site/Testimonials";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Loader2, Search, ArrowRight } from "lucide-react";

const title = "Real Estate Insights | 360 Real Estate Agents Sri Lanka";
const description =
  "Expert guidance on buying, renting and investing in Sri Lankan property — market reports, legal tips and neighbourhood guides from 360 Real Estate Agents.";

const PAGE_SIZE = 9;

export const Route = createFileRoute("/blog/")({
  component: BlogIndex,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://aura-estate-builder.lovable.app/blog" }],
  }),
});

function BlogCard({ post, index }: { post: PostRow; index: number }) {
  return (
    <Reveal delay={Math.min(index, 5) * 0.06}>
      <Link
        to="/blog/$slug"
        params={{ slug: post.slug }}
        className="card-lift group block h-full overflow-hidden rounded-3xl border border-border bg-card"
      >
        <div className="aspect-16/10 overflow-hidden bg-muted">
          {post.cover_image && (
            <img
              src={post.cover_image}
              alt={post.title}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest">
            <span className="font-semibold text-gold">{post.category ?? "Insights"}</span>
            <span className="text-muted-foreground">{formatPostDate(post)}</span>
          </div>
          <h2 className="mt-3 text-lg font-semibold leading-snug text-foreground group-hover:text-gold">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
          )}
        </div>
      </Link>
    </Reveal>
  );
}

function BlogIndex() {
  const { data: posts = [], isLoading } = usePublishedPosts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean) as string[]))],
    [posts],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const inCategory = category === "All" || p.category === category;
      const inQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.excerpt ?? "").toLowerCase().includes(q) ||
        (p.content ?? "").toLowerCase().includes(q) ||
        (p.tags ?? []).some((t) => t.toLowerCase().includes(q));
      return inCategory && inQuery;
    });
  }, [posts, query, category]);

  const featured = !query && category === "All" ? (filtered.find((p) => p.featured) ?? null) : null;
  const rest = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;
  const shown = rest.slice(0, visible);

  return (
    <div className="min-h-dvh bg-background">
      <Navbar />
      <main className="pt-28">
        <section className="relative overflow-hidden bg-gradient-dark py-16 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-gold/20 blur-3xl" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Journal</p>
              <h1 className="mt-3 text-3xl font-bold text-charcoal-foreground sm:text-5xl">
                Real Estate Insights
              </h1>
              <p className="mt-4 max-w-2xl text-sm text-charcoal-foreground/70 sm:text-base">{description}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 flex max-w-md items-center gap-3 rounded-full border border-gold/30 bg-charcoal/50 px-5">
                <Search className="size-4 text-gold" />
                <label className="flex-1">
                  <span className="sr-only">Search articles</span>
                  <input
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setVisible(PAGE_SIZE);
                    }}
                    placeholder="Search articles…"
                    className="h-12 w-full bg-transparent text-sm text-charcoal-foreground outline-none placeholder:text-charcoal-foreground/40"
                  />
                </label>
              </div>
            </Reveal>

            {categories.length > 1 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setCategory(c);
                      setVisible(PAGE_SIZE);
                    }}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors ${
                      c === category
                        ? "border-gold bg-gold/15 text-gold"
                        : "border-charcoal-foreground/20 text-charcoal-foreground/70 hover:border-gold/50 hover:text-gold"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="section-pad">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            {isLoading && (
              <div className="py-20 text-center">
                <Loader2 className="mx-auto size-6 animate-spin text-gold" />
              </div>
            )}

            {!isLoading && posts.length === 0 && (
              <p className="py-20 text-center text-sm text-muted-foreground">No articles published yet.</p>
            )}

            {!isLoading && posts.length > 0 && filtered.length === 0 && (
              <p className="py-20 text-center text-sm text-muted-foreground">
                No articles match your search.
              </p>
            )}

            {featured && (
              <Reveal>
                <Link
                  to="/blog/$slug"
                  params={{ slug: featured.slug }}
                  className="card-lift group mb-14 grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-2"
                >
                  <div className="aspect-16/10 overflow-hidden bg-muted lg:aspect-auto">
                    {featured.cover_image && (
                      <img
                        src={featured.cover_image}
                        alt={featured.title}
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="flex flex-col justify-center p-8 sm:p-12">
                    <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                      Featured article
                    </span>
                    <h2 className="mt-4 text-2xl font-bold leading-tight text-foreground sm:text-3xl">
                      {featured.title}
                    </h2>
                    <p className="mt-3 text-sm text-muted-foreground">{formatPostDate(featured)}</p>
                    {featured.excerpt && (
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{featured.excerpt}</p>
                    )}
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-gold">
                      Read article <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}

            <AnimatePresence mode="popLayout">
              <motion.div
                key={`${category}-${query}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
              >
                {shown.map((p, i) => (
                  <BlogCard key={p.id} post={p} index={i} />
                ))}
              </motion.div>
            </AnimatePresence>

            {rest.length > visible && (
              <div className="mt-12 text-center">
                <Button variant="goldOutline" size="lg" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Load More
                </Button>
              </div>
            )}
          </div>
        </section>

        <Newsletter />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
