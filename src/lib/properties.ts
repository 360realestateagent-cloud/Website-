import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/* eslint-disable @typescript-eslint/no-explicit-any -- marketplace columns are extended by the pending migration */

export type ListingType = "sale" | "rent" | "commercial";
export type Property = {
  id: string;
  title: string;
  slug: string | null;
  description: string | null;
  price: number;
  price_label: string | null;
  currency?: string | null;
  listing_type: ListingType;
  status: string;
  property_type: string | null;
  district: string | null;
  city: string | null;
  address: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  parking: number | null;
  area?: number | null;
  area_unit?: string | null;
  floor_area: string | null;
  furnished?: boolean | null;
  latitude?: number | null;
  longitude?: number | null;
  images: string[];
  featured: boolean;
  verified: boolean;
  created_at: string;
  agent_id: string | null;
  agents?: Agent | null;
};
export type Agent = {
  id: string;
  name: string;
  photo_url: string | null;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  role_title: string | null;
  bio: string | null;
};
export type PropertyFilters = {
  keyword?: string;
  district?: string;
  city?: string;
  propertyType?: string;
  minPrice?: string;
  maxPrice?: string;
  bedrooms?: string;
  bathrooms?: string;
  minArea?: string;
  furnished?: string;
  sort?: string;
  page?: number;
};
export const PAGE_SIZE = 12;
export const ACTIVE_PROPERTY_STATUSES = ["approved", "published"];
const db = supabase as any;

export function propertyImage(p: Property) {
  return p.images?.[0] || "";
}
export function propertyArea(p: Property) {
  return p.area
    ? `${Number(p.area).toLocaleString()} ${p.area_unit || "sq ft"}`
    : p.floor_area || "Area on request";
}
export function propertyPrice(p: Property) {
  return p.price_label || `${p.currency || "LKR"} ${Number(p.price).toLocaleString("en-LK")}`;
}

export async function fetchProperties(type: ListingType, filters: PropertyFilters = {}) {
  const page = Math.max(1, filters.page || 1);
  let q = db
    .from("properties")
    .select("*, agents(id,name,photo_url,phone,whatsapp,email,role_title,bio)", { count: "exact" })
    .eq("listing_type", type)
    .in("status", ACTIVE_PROPERTY_STATUSES);
  if (filters.keyword)
    q = q.or(
      `title.ilike.%${filters.keyword}%,description.ilike.%${filters.keyword}%,city.ilike.%${filters.keyword}%`,
    );
  if (filters.district) q = q.eq("district", filters.district);
  if (filters.city) q = q.eq("city", filters.city);
  if (filters.propertyType) q = q.eq("property_type", filters.propertyType);
  if (filters.minPrice) q = q.gte("price", Number(filters.minPrice));
  if (filters.maxPrice) q = q.lte("price", Number(filters.maxPrice));
  if (filters.bedrooms) q = q.gte("bedrooms", Number(filters.bedrooms));
  if (filters.bathrooms) q = q.gte("bathrooms", Number(filters.bathrooms));
  if (filters.minArea) q = q.gte("area", Number(filters.minArea));
  if (filters.furnished === "true") q = q.eq("furnished", true);
  if (filters.furnished === "false") q = q.eq("furnished", false);
  if (filters.sort === "price-asc") q = q.order("price", { ascending: true });
  else if (filters.sort === "price-desc") q = q.order("price", { ascending: false });
  else if (filters.sort === "area") q = q.order("area", { ascending: false, nullsFirst: false });
  else if (filters.sort === "featured")
    q = q.order("featured", { ascending: false }).order("created_at", { ascending: false });
  else q = q.order("created_at", { ascending: false });
  q = q.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  const { data, error, count } = await q;
  if (error) throw error;
  return { properties: (data || []) as Property[], count: count || 0 };
}

export function useProperties(type: ListingType, filters: PropertyFilters = {}) {
  return useQuery({
    queryKey: ["properties", type, filters],
    queryFn: () => fetchProperties(type, filters),
  });
}

export function usePropertyCategories() {
  return useQuery({
    queryKey: ["properties", "categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("id, name, slug, icon, properties(count)")
        .in("properties.status", ACTIVE_PROPERTY_STATUSES)
        .order("sort_order")
        .order("name");
      if (error) throw error;
      return data.map(({ properties, ...category }) => ({
        ...category,
        count: properties[0]?.count ?? 0,
      }));
    },
  });
}

export function useLocationListingCounts(locationNames: readonly string[]) {
  return useQuery({
    queryKey: ["properties", "location-counts", locationNames],
    queryFn: async () =>
      Object.fromEntries(
        await Promise.all(
          locationNames.map(async (name) => {
            const { count, error } = await supabase
              .from("properties")
              .select("id", { count: "exact", head: true })
              .in("status", ACTIVE_PROPERTY_STATUSES)
              .or(`city.ilike.${name},district.ilike.${name}`);
            if (error) throw error;
            return [name, count ?? 0] as const;
          }),
        ),
      ),
    refetchInterval: 30_000,
  });
}
