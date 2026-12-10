import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { publicAgentsQueryKey } from "@/lib/agents";

/* eslint-disable @typescript-eslint/no-explicit-any */
// Admin screens are schema-driven, so queries are built dynamically.
const db = () => supabase as any;

export type TableName =
  | "properties"
  | "new_projects"
  | "agents"
  | "categories"
  | "districts"
  | "cities"
  | "blog_posts"
  | "inquiries"
  | "contact_messages"
  | "reviews"
  | "profiles"
  | "user_roles"
  | "happy_customers_gallery"
  | "site_settings";

export function useSession() {
  return useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const { data } = await supabase.auth.getUser();
      return data.user ?? null;
    },
  });
}

export function useIsAdmin() {
  return useQuery({
    queryKey: ["is-admin"],
    queryFn: async () => {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;
      if (!user) return false;
      const { data } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();
      return Boolean(data);
    },
  });
}

export function useRows<T = Record<string, unknown>>(
  table: TableName,
  opts: { order?: string; ascending?: boolean; select?: string } = {},
) {
  return useQuery({
    queryKey: ["rows", table, opts.select ?? "*", opts.order ?? "created_at"],
    queryFn: async () => {
      let q = db()
        .from(table)
        .select(opts.select ?? "*");
      if (opts.order !== null) {
        q = q.order(opts.order ?? "created_at", { ascending: opts.ascending ?? false });
      }
      const { data, error } = await q;
      if (error) throw error;
      return (data ?? []) as T[];
    },
  });
}

export function useSaveRow(table: TableName) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      values,
    }: {
      id?: string | undefined;
      values: Record<string, unknown>;
    }) => {
      if (table === "properties") {
        const properties = db().from("properties");
        const operation = id ? properties.update(values).eq("id", id) : properties.insert(values);
        const { data, error } = await operation.select("id").maybeSingle();
        if (error?.code === "23505" && error.message.includes("properties_slug_key")) {
          throw new Error("This property URL is already in use. Enter a different Slug (url).");
        }
        if (error?.code === "22003") {
          throw new Error(
            "A property number is outside the database range. Check the price, counts and coordinates.",
          );
        }
        if (error) throw error;
        if (!data) throw new Error("No property was saved. Check your admin access and try again.");
        return;
      }
      if (id) {
        const { error } = await db().from(table).update(values).eq("id", id);
        if (error) throw error;
      } else {
        const { error } = await db().from(table).insert(values);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rows", table] });
      qc.invalidateQueries({ queryKey: ["admin-stats"] });
      qc.invalidateQueries({ queryKey: ["properties"] });
      qc.invalidateQueries({ queryKey: ["homepage-featured-properties"] });
      if (table === "properties") {
        qc.invalidateQueries({ queryKey: ["property"] });
        qc.invalidateQueries({ queryKey: ["similar"] });
      }
      if (table === "agents") qc.invalidateQueries({ queryKey: publicAgentsQueryKey });
      toast.success("Saved");
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useDeleteRow(table: TableName) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await db().from(table).delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rows", table] });
      qc.invalidateQueries({ queryKey: ["admin-stats"] });
      qc.invalidateQueries({ queryKey: ["properties"] });
      qc.invalidateQueries({ queryKey: ["homepage-featured-properties"] });
      if (table === "properties") {
        qc.invalidateQueries({ queryKey: ["property"] });
        qc.invalidateQueries({ queryKey: ["similar"] });
      }
      if (table === "agents") qc.invalidateQueries({ queryKey: publicAgentsQueryKey });
      toast.success("Deleted");
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

async function decodeImage(url: string) {
  const image = new Image();
  image.src = url;
  await image.decode();
}

export async function uploadMedia(file: File, bucket = "media"): Promise<string> {
  if (bucket === "property-images") {
    const previewUrl = URL.createObjectURL(file);
    try {
      await decodeImage(previewUrl);
    } catch {
      throw new Error(
        `Could not open ${file.name}. Choose a supported image such as JPG, PNG or WebP.`,
      );
    } finally {
      URL.revokeObjectURL(previewUrl);
    }
  }

  const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
  const storage = supabase.storage.from(bucket);
  const { error } = await storage.upload(path, file, { upsert: false });
  if (error) throw error;
  if (bucket === "property-images") {
    const { data } = storage.getPublicUrl(path);
    try {
      await decodeImage(data.publicUrl);
    } catch {
      await storage.remove([path]);
      throw new Error(
        `Could not load ${file.name} from public property storage. Please try again.`,
      );
    }
    return data.publicUrl;
  }
  const { data, error: urlError } = await storage.createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
  if (urlError) throw urlError;
  return data.signedUrl;
}

export function formatLKR(value: number | null | undefined) {
  if (value == null) return "—";
  return `Rs. ${Number(value).toLocaleString("en-LK")}`;
}
