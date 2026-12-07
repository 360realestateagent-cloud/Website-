import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/* eslint-disable @typescript-eslint/no-explicit-any -- table is introduced by the pending migration */
const db = supabase as any;
export const PROJECT_PAGE_SIZE = 12;
export type ProjectAgent = {
  id: string;
  name: string;
  photo_url: string | null;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  role_title: string | null;
};
export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  developer: string | null;
  project_type: string;
  status: string;
  location: string | null;
  district: string | null;
  city: string | null;
  address: string | null;
  price_from: number | null;
  price_to: number | null;
  currency: string;
  completion_date: string | null;
  total_units: number | null;
  available_units: number | null;
  featured_image: string | null;
  images: string[];
  amenities: string[];
  latitude: number | null;
  longitude: number | null;
  featured: boolean;
  published: boolean;
  created_at: string;
  agent_id: string | null;
  agents?: ProjectAgent | null;
};
export type ProjectFilters = {
  search?: string;
  developer?: string;
  projectType?: string;
  district?: string;
  city?: string;
  minPrice?: string;
  maxPrice?: string;
  status?: string;
  completion?: string;
  sort?: string;
  page?: number;
};
export function projectImage(p: Project) {
  return p.featured_image || p.images?.[0] || "";
}
export function projectPrice(p: Project) {
  if (p.price_from == null) return "Price on request";
  const from = `${p.currency || "LKR"} ${Number(p.price_from).toLocaleString("en-LK")}`;
  return p.price_to ? `${from} – ${Number(p.price_to).toLocaleString("en-LK")}` : `From ${from}`;
}
export async function fetchProjects(filters: ProjectFilters = {}) {
  const page = Math.max(1, filters.page || 1);
  let q = db
    .from("new_projects")
    .select("*, agents(id,name,photo_url,phone,whatsapp,email,role_title)", { count: "exact" })
    .eq("published", true);
  if (filters.search)
    q = q.or(
      `title.ilike.%${filters.search}%,location.ilike.%${filters.search}%,developer.ilike.%${filters.search}%`,
    );
  if (filters.developer) q = q.ilike("developer", `%${filters.developer}%`);
  if (filters.projectType) q = q.eq("project_type", filters.projectType);
  if (filters.district) q = q.eq("district", filters.district);
  if (filters.city) q = q.eq("city", filters.city);
  if (filters.minPrice) q = q.gte("price_from", Number(filters.minPrice));
  if (filters.maxPrice) q = q.lte("price_from", Number(filters.maxPrice));
  if (filters.status) q = q.eq("status", filters.status);
  if (filters.completion) q = q.lte("completion_date", filters.completion);
  if (filters.sort === "price-asc")
    q = q.order("price_from", { ascending: true, nullsFirst: false });
  else if (filters.sort === "price-desc")
    q = q.order("price_from", { ascending: false, nullsFirst: false });
  else if (filters.sort === "completion")
    q = q.order("completion_date", { ascending: true, nullsFirst: false });
  else q = q.order("created_at", { ascending: false });
  q = q.range((page - 1) * PROJECT_PAGE_SIZE, page * PROJECT_PAGE_SIZE - 1);
  const { data, error, count } = await q;
  if (error) throw error;
  return { projects: (data || []) as Project[], count: count || 0 };
}
export function useProjects(filters: ProjectFilters = {}) {
  return useQuery({ queryKey: ["new-projects", filters], queryFn: () => fetchProjects(filters) });
}
