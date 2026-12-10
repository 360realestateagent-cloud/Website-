import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { Footer, FloatingActions } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useFavoriteIds } from "@/lib/favorites";
import { ACTIVE_PROPERTY_STATUSES, type Property } from "@/lib/properties";

export const Route = createFileRoute("/favorites")({
  component: FavoritesPage,
  head: () => ({
    meta: [{ title: "Favorites | 360 Real Estate" }, { name: "robots", content: "noindex" }],
  }),
});

function FavoritesPage() {
  const ids = useFavoriteIds();
  const properties = useQuery({
    queryKey: ["properties", "favorites", ids],
    enabled: Boolean(ids?.length),
    queryFn: async () => {
      const savedIds = ids ?? [];
      const pages = [];
      for (let index = 0; index < savedIds.length; index += 50) {
        const { data, error } = await supabase
          .from("properties")
          .select("*, agents(id,name,photo_url,phone,whatsapp,email,role_title,bio)")
          .in("id", savedIds.slice(index, index + 50))
          .in("status", [...ACTIVE_PROPERTY_STATUSES, "sold", "rented"]);
        if (error) throw error;
        pages.push(...(data as Property[]));
      }
      const byId = new Map(pages.map((property) => [property.id, property]));
      return savedIds.flatMap((id) => byId.get(id) ?? []);
    },
  });

  return (
    <div className="min-h-dvh bg-background">
      <Navbar />
      <main className="mx-auto min-h-[60vh] max-w-7xl px-4 pb-16 pt-28 sm:px-6">
        <h1 className="mb-8 text-3xl font-bold">Favorites</h1>
        {ids === null || properties.isLoading ? (
          <p role="status">Loading favorites…</p>
        ) : properties.isError ? (
          <div className="space-y-4">
            <p role="alert">Could not load favorites.</p>
            <Button variant="outline" onClick={() => void properties.refetch()}>
              Retry
            </Button>
          </div>
        ) : properties.data?.length ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {properties.data.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <p>
              {ids.length
                ? "Your saved properties are currently unavailable."
                : "Tap a property’s heart to save it here."}
            </p>
            <Button asChild variant="goldOutline">
              <Link to="/properties/buy">Browse properties</Link>
            </Button>
          </div>
        )}
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
