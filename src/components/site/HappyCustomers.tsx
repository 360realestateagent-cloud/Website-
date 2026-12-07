import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface GalleryItem {
  id: string;
  image_url: string;
  customer_name: string | null;
  location: string | null;
  caption: string | null;
}

export function HappyCustomers() {
  const { data: items = [] } = useQuery({
    queryKey: ["happy-customers-gallery"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("happy_customers_gallery")
        .select("id, image_url, customer_name, location, caption")
        .eq("published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as unknown as GalleryItem[];
    },
  });

  const [index, setIndex] = useState(0);
  const count = items.length;

  useEffect(() => {
    if (count < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 5000);
    return () => clearInterval(t);
  }, [count]);

  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [count, index]);

  if (!count) return null;

  const active = items[Math.min(index, count - 1)]!;

  return (
    <section className="bg-muted/40 py-20" aria-labelledby="happy-customers-heading">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">
            Our Clients
          </span>
          <h2
            id="happy-customers-heading"
            className="mt-3 text-3xl font-bold text-foreground md:text-4xl"
          >
            Trusted By Our Clients
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
            Real handovers, real families — moments from properties we closed across Sri Lanka.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-card shadow-lg">
          <img
            src={active.image_url}
            alt={
              active.caption ??
              `${active.customer_name ?? "Happy customer"} of 360 Real Estate Agents Sri Lanka`
            }
            loading="lazy"
            className="h-[320px] w-full object-cover md:h-[460px]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 to-transparent p-6 md:p-10">
            <Quote className="mb-2 h-6 w-6 text-gold" />
            {active.caption && (
              <p className="max-w-2xl text-base text-charcoal-foreground md:text-lg">
                {active.caption}
              </p>
            )}
            <p className="mt-3 text-sm font-semibold text-gold">
              {active.customer_name ?? "Valued client"}
              {active.location ? ` · ${active.location}` : ""}
            </p>
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => setIndex((i) => (i - 1 + count) % count)}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 text-foreground shadow hover:bg-background"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setIndex((i) => (i + 1) % count)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 text-foreground shadow hover:bg-background"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {count > 1 && (
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show photo ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-14 w-20 overflow-hidden rounded-xl border-2 transition ${
                  i === index ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={item.image_url}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
