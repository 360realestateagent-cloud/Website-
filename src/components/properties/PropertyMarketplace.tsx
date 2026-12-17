import { useEffect, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer, FloatingActions } from "@/components/site/Footer";
import { PropertyCard } from "./PropertyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PAGE_SIZE, type ListingType, type PropertyFilters, useProperties } from "@/lib/properties";

const types: Record<ListingType, string[]> = {
  sale: ["House", "Apartment", "Villa", "Land"],
  rent: ["House", "Apartment", "Villa"],
  commercial: [
    "Office",
    "Shop",
    "Warehouse",
    "Commercial Building",
    "Retail Space",
    "Land",
    "Hotel",
    "Other Commercial",
  ],
};
export function PropertyMarketplace({
  type,
  title,
  subtitle,
}: {
  type: ListingType;
  title: string;
  subtitle: string;
}) {
  const [draft, setDraft] = useState<PropertyFilters>({ sort: "newest", page: 1 });
  const [filters, setFilters] = useState<PropertyFilters>(draft);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextFilters: PropertyFilters = { sort: "newest", page: 1 };
    const numericFilters = ["bedrooms", "bathrooms", "maxPrice"] as const;
    for (const key of ["keyword", "district", "propertyType"] as const) {
      const value = params.get(key)?.trim();
      if (value) nextFilters[key] = value;
    }
    for (const key of numericFilters) {
      const value = params.get(key)?.trim();
      if (value && Number.isFinite(Number(value)) && Number(value) >= 0) {
        nextFilters[key] = value;
      }
    }
    if (numericFilters.some((key) => nextFilters[key]) || nextFilters.propertyType) {
      setShow(true);
    }
    setDraft(nextFilters);
    setFilters(nextFilters);
  }, []);
  const query = useProperties(type, filters);
  const pages = Math.max(1, Math.ceil((query.data?.count || 0) / PAGE_SIZE));
  const field = (key: keyof PropertyFilters, placeholder: string, typeName = "text") => (
    <Input
      type={typeName}
      placeholder={placeholder}
      value={draft[key] || ""}
      onChange={(e) => setDraft((v) => ({ ...v, [key]: e.target.value }))}
    />
  );
  return (
    <div className="min-h-dvh bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="bg-gradient-dark px-4 py-16 text-center text-charcoal-foreground sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[.3em] text-gold">
            360 Property Marketplace
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-bold sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-charcoal-foreground/65 sm:text-base">
            {subtitle}
          </p>
        </section>
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setFilters({ ...draft, page: 1 });
            }}
            className="rounded-3xl border border-gold/25 bg-card p-4 shadow-luxe sm:p-6"
          >
            <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_auto]">
              <div className="relative">
                <Search className="absolute left-3 top-3 size-4 text-gold" />
                <Input
                  className="pl-10"
                  placeholder="Search by keyword or location"
                  value={draft.keyword || ""}
                  onChange={(e) => setDraft((v) => ({ ...v, keyword: e.target.value }))}
                />
              </div>
              {field("district", "District")}
              {field("city", "City")}
              <Button className="bg-gradient-gold text-charcoal">Search</Button>
            </div>
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="mt-4 flex items-center gap-2 text-sm font-medium text-gold"
            >
              <SlidersHorizontal className="size-4" /> Advanced Filters
            </button>
            {show && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <select
                  className="h-10 rounded-md border border-input bg-background px-3 text-sm"
                  value={draft.propertyType || ""}
                  onChange={(e) => setDraft((v) => ({ ...v, propertyType: e.target.value }))}
                >
                  <option value="">Property type</option>
                  {types[type].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
                {field(
                  "minPrice",
                  type === "rent" ? "Minimum monthly rent" : "Minimum price",
                  "number",
                )}
                {field(
                  "maxPrice",
                  type === "rent" ? "Maximum monthly rent" : "Maximum price",
                  "number",
                )}
                {field("minArea", "Minimum area", "number")}
                {type !== "commercial" && field("bedrooms", "Bedrooms", "number")}
                {type !== "commercial" && field("bathrooms", "Bathrooms", "number")}
                {type === "commercial" && field("bathrooms", "Parking spaces", "number")}
                {type === "rent" && (
                  <select
                    className="h-10 rounded-md border border-input bg-background px-3 text-sm"
                    value={draft.furnished || ""}
                    onChange={(e) => setDraft((v) => ({ ...v, furnished: e.target.value }))}
                  >
                    <option value="">Any furnishing</option>
                    <option value="true">Furnished</option>
                    <option value="false">Unfurnished</option>
                  </select>
                )}
              </div>
            )}
          </form>
          <div className="my-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              {query.data?.count || 0} properties found
            </p>
            <select
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={draft.sort}
              onChange={(e) => {
                const sort = e.target.value;
                setDraft((v) => ({ ...v, sort }));
                setFilters((v) => ({ ...v, sort, page: 1 }));
              }}
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area">Largest Area</option>
              <option value="featured">Featured First</option>
            </select>
          </div>
          {query.isLoading ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-[3/4] animate-pulse rounded-3xl bg-muted" />
              ))}
            </div>
          ) : query.isError ? (
            <div className="rounded-3xl border border-destructive/30 p-12 text-center">
              <h2 className="font-semibold">Properties could not be loaded</h2>
              <p className="mt-2 text-sm text-muted-foreground">Please try again shortly.</p>
            </div>
          ) : !query.data?.properties.length ? (
            <div className="rounded-3xl border border-dashed border-gold/30 p-16 text-center">
              <h2 className="text-xl font-semibold">No properties found</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Try changing your search filters.
              </p>
            </div>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {query.data.properties.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          )}
          {pages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button
                variant="outline"
                disabled={(filters.page || 1) <= 1}
                onClick={() => setFilters((v) => ({ ...v, page: (v.page || 1) - 1 }))}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {filters.page || 1} of {pages}
              </span>
              <Button
                variant="outline"
                disabled={(filters.page || 1) >= pages}
                onClick={() => setFilters((v) => ({ ...v, page: (v.page || 1) + 1 }))}
              >
                Next
              </Button>
            </div>
          )}
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
