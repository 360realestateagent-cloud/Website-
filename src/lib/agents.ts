import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const publicAgentsQueryKey = ["public-agents"] as const;

export function usePublicAgents() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = supabase
      .channel("public-agent-updates")
      .on("postgres_changes", { event: "*", schema: "public", table: "agents" }, () => {
        void queryClient.invalidateQueries({ queryKey: publicAgentsQueryKey });
      })
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: publicAgentsQueryKey,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("agents")
        .select("id, name, role_title, photo_url")
        .eq("is_active", true)
        .order("created_at")
        .order("id");
      if (error) throw error;
      return data;
    },
    // Once an agent is hidden, public clients may stop receiving its change events.
    refetchInterval: 30_000,
  });
}
