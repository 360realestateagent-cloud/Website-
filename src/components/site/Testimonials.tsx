import { useEffect, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Quote, Star, ArrowRight, MessageCircle } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/data/site";
import { usePublishedPosts, formatPostDate } from "@/lib/blog";
import { useSiteSettings, waLink } from "@/lib/settings";

export function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5500);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[i]!;

  return (
    <section className="section-pad relative overflow-hidden bg-gradient-dark">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading invert eyebrow="Testimonials" title="Loved by Buyers & Sellers" />
        <div className="relative mt-12 min-h-64">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl glass-dark p-8 text-center sm:p-12"
            >
              <Quote className="mx-auto size-8 text-gold" />
              <div className="mt-5 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-current text-gold" />
                ))}
              </div>
              <p className="mt-6 text-base leading-relaxed text-charcoal-foreground/85 sm:text-lg">
                &ldquo;{t.text}&rdquo;
              </p>
              <footer className="mt-6">
                <p className="font-semibold text-gold">{t.name}</p>
                <p className="text-xs text-charcoal-foreground/60">{t.city}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, d) => (
            <button
              key={d}
              aria-label={`Show testimonial ${d + 1}`}
              onClick={() => setI(d)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                d === i ? "w-8 bg-gradient-gold" : "w-3 bg-charcoal-foreground/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Blog() {
  const { data: items = [], isLoading } = usePublishedPosts(3);

  if (!isLoading && items.length === 0) return null;

  return (
    <section className="section-pad bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Journal"
          title="Latest From Our Blog"
          subtitle="Market data, legal guidance and investment thinking from our advisory desk."
        />
        {isLoading ? (
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-96 animate-pulse rounded-3xl border border-border bg-muted/40" />
            ))}
          </div>
        ) : (
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <Link to="/blog/$slug" params={{ slug: p.slug }} className="block h-full">
                  <article className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
                    <div className="aspect-16/10 overflow-hidden bg-muted">
                      {p.cover_image && (
                        <img
                          src={p.cover_image}
                          alt={p.title}
                          loading="lazy"
                          width={1200}
                          height={750}
                          className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest">
                        <span className="font-semibold text-gold">{p.category ?? "Insights"}</span>
                        <span className="text-muted-foreground">{formatPostDate(p)}</span>
                      </div>
                      <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground">{p.title}</h3>
                      {p.excerpt && (
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                          {p.excerpt}
                        </p>
                      )}
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-gold">
                        Read more <ArrowRight className="size-4" />
                      </span>
                    </div>
                  </article>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Button variant="goldOutline" size="lg" asChild>
            <Link to="/blog">View All Articles</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}


export function Newsletter() {
  const [message, setMessage] = useState("");
  const { settings } = useSiteSettings();

  function sendWhatsAppMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = message.trim();
    if (!text || !settings.whatsapp_number) return;
    window.open(waLink(settings.whatsapp_number, text), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="section-pad surface-alt">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-dark px-6 py-14 text-center sm:px-14">
            <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-gold/20 blur-3xl" />
            <span className="grid mx-auto size-14 place-items-center rounded-2xl bg-gold/15 text-gold">
              <MessageCircle className="size-6" />
            </span>
            <h2 className="mt-6 text-2xl font-bold text-charcoal-foreground sm:text-3xl">
              Chat With Our Property Team
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-charcoal-foreground/70">
              Tell us what kind of property you are looking for and our team will assist you on WhatsApp.
            </p>
            <form
              className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
              onSubmit={sendWhatsAppMessage}
            >
              <label className="flex-1">
                <span className="sr-only">Your message</span>
                <input
                  type="text"
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="I'm looking for a property in Colombo..."
                  className="h-12 w-full rounded-full border border-gold/30 bg-charcoal/50 px-5 text-sm text-charcoal-foreground outline-none transition-colors placeholder:text-charcoal-foreground/40 focus:border-gold"
                />
              </label>
              <Button type="submit" variant="gold" size="lg" disabled={!settings.whatsapp_number}>
                <MessageCircle className="size-4" />
                Send on WhatsApp
              </Button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
