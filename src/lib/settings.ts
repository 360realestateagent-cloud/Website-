import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface SiteSettings {
  site_name: string;
  email: string;
  phones: string[];
  address: string;
  whatsapp_number: string;
  whatsapp_message: string;
  whatsapp_enabled: boolean;
  facebook_url: string;
  instagram_url: string;
  tiktok_url: string;
  youtube_url: string;
  google_maps_url: string;
  footer_description: string;
  copyright_text: string;
}

export const defaultSettings: SiteSettings = {
  site_name: "360 Real Estate Agents Sri Lanka",
  email: "360realestateagent@gmail.com",
  phones: ["072 222 2300", "071 1808 001"],
  address: "3/26, 2nd Lane, Araliya Garden, Kanuwana, Ja-Ela",
  whatsapp_number: "94722222300",
  whatsapp_message: "Hello 360 Real Estate, I'd like to know more about your listings.",
  whatsapp_enabled: true,
  facebook_url: "",
  instagram_url: "",
  tiktok_url: "",
  youtube_url: "",
  google_maps_url: "https://www.google.com/maps?q=Araliya+Garden+Kanuwana+Ja-Ela&output=embed",
  footer_description:
    "Sri Lanka's premium property marketplace. Verified listings, expert agents and secure transactions since 2015.",
  copyright_text: "360 Real Estate Agents Sri Lanka. All rights reserved.",
};

export const SETTINGS_KEY = "general";

function normalize(value: unknown): SiteSettings {
  const raw = (value ?? {}) as Partial<SiteSettings>;
  const phones = Array.isArray(raw.phones)
    ? raw.phones.filter(Boolean)
    : typeof raw.phones === "string"
      ? String(raw.phones)
          .split(",")
          .map((p) => p.trim())
          .filter(Boolean)
      : defaultSettings.phones;
  return { ...defaultSettings, ...raw, phones };
}

export function useSiteSettings() {
  const query = useQuery({
    queryKey: ["site-settings", SETTINGS_KEY],
    staleTime: 5 * 60 * 1000,
    queryFn: async (): Promise<SiteSettings> => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", SETTINGS_KEY)
        .maybeSingle();
      if (error) throw error;
      return normalize(data?.value);
    },
  });
  return { settings: query.data ?? defaultSettings, isLoading: query.isLoading };
}

export function waLink(number: string, message?: string) {
  const digits = (number || "").replace(/[^0-9]/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export function telLink(phone: string) {
  return `tel:${(phone || "").replace(/[^0-9+]/g, "")}`;
}
