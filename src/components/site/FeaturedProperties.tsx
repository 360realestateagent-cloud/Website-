import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { ACTIVE_PROPERTY_STATUSES, type Property } from "@/lib/properties";

/* eslint-disable @typescript-eslint/no-explicit-any -- relation shape includes pending marketplace columns */

const db = supabase as any;
export function FeaturedProperties() {
  const query = useQuery({
    queryKey: ["homepage-featured-properties"],
    queryFn: async () => {
      const { data, error } = await db
        .from("properties")
        .select("*, agents(id,name,photo_url,phone,whatsapp,email,role_title,bio)")
        .in("status", ACTIVE_PROPERTY_STATUSES)
        .eq("featured", true)
        .order("created_at", { ascending: false })
        .limit(8);
      if (error) throw error;
      return (data || []) as Property[];
    },
  });
  return (
    <section className="section-pad bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Handpicked"
          title="Featured Luxury Properties"
          subtitle="Every listing is managed directly from the 360 Real Estate administration dashboard."
        />
        {query.isLoading ? (
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] animate-pulse rounded-3xl bg-muted" />
            ))}
          </div>
        ) : query.isError ? (
          <p className="mt-12 text-center text-sm text-muted-foreground">
            Featured properties could not be loaded.
          </p>
        ) : !query.data?.length ? (
          <div className="mt-12 rounded-3xl border border-dashed border-gold/30 p-12 text-center">
            <h3 className="font-semibold">No featured properties yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Published properties marked as featured will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {query.data.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        )}
        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <Button asChild variant="dark" size="lg">
            <a href="/properties/buy">View All Properties</a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
