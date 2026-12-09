import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ResourceManager, type Row } from "@/components/admin/ResourceManager";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { publicAgentsQueryKey } from "@/lib/agents";

export const Route = createFileRoute("/_authenticated/admin/agents")({
  component: AgentsPage,
  head: () => ({ meta: [{ title: "Agents | 360 Admin" }, { name: "robots", content: "noindex" }] }),
});

const existingTeam = [
  {
    id: "294eddf9-27cc-48b4-bf9e-e162ed6a73c1",
    name: "Nuwan Gunasekaa",
    role_title: "Managing Director/CEO",
    photo_url: "/agent-images/agent-1-grey-suit.png",
  },
  {
    id: "294eddf9-27cc-48b4-bf9e-e162ed6a73c2",
    name: "Prof. Menaka Kodisinghe",
    role_title: "Consultant",
    photo_url: "/agent-images/prof-menaka-kodisinghe.jpeg",
  },
  {
    id: "294eddf9-27cc-48b4-bf9e-e162ed6a73c3",
    name: "Salani Gunasinha",
    role_title: "Customer Care Executive",
    photo_url: "/agent-images/agent-3-white-shirt.png",
  },
  {
    id: "294eddf9-27cc-48b4-bf9e-e162ed6a73c4",
    name: "Salani Gunasinha",
    role_title: "Customer Care Executive",
    photo_url: "/agent-images/agent-4-blue-outfit.png",
  },
];

function AgentsPage() {
  const queryClient = useQueryClient();
  const importTeam = useMutation({
    mutationFn: async () => {
      const now = Date.now();
      const profiles = existingTeam.map((agent, index) => ({
        ...agent,
        is_active: true,
        created_at: new Date(now + index).toISOString(),
      }));
      const { error } = await supabase
        .from("agents")
        .upsert(profiles, { onConflict: "id", ignoreDuplicates: true });
      if (error) throw error;
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["rows", "agents"] }),
        queryClient.invalidateQueries({ queryKey: publicAgentsQueryKey }),
      ]);
      toast.success("Existing team imported");
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <ResourceManager
      table="agents"
      title="Agents"
      subtitle="Manage the homepage team, profile photos and contact details."
      emptyState={
        <div className="space-y-3">
          <p>No team profiles yet.</p>
          <Button variant="outline" disabled={importTeam.isPending} onClick={() => importTeam.mutate()}>
            {importTeam.isPending ? "Importing…" : "Import existing team"}
          </Button>
        </div>
      }
      columns={[
        {
          name: "name",
          label: "Agent",
          render: (r: Row) => (
            <div className="flex items-center gap-3">
              {r["photo_url"] ? (
                <img src={r["photo_url"]} alt="" className="h-9 w-9 rounded-full object-cover" />
              ) : (
                <div className="h-9 w-9 rounded-full bg-muted" />
              )}
              <span className="font-medium">{r["name"]}</span>
            </div>
          ),
        },
        { name: "role_title", label: "Role" },
        { name: "phone", label: "Phone" },
        { name: "email", label: "Email" },
        { name: "deals_count", label: "Deals" },
        {
          name: "is_active",
          label: "Active",
          render: (r: Row) => (r["is_active"] ? "Yes" : "No"),
        },
      ]}
      defaults={{ is_active: true, rating: 5, deals_count: 0 }}
      fields={[
        { name: "name", label: "Full name", type: "text", required: true },
        { name: "role_title", label: "Role title", type: "text" },
        { name: "email", label: "Email", type: "text" },
        { name: "phone", label: "Phone", type: "text" },
        { name: "whatsapp", label: "WhatsApp number", type: "text" },
        { name: "experience_years", label: "Years of experience", type: "number" },
        { name: "rating", label: "Rating (0-5)", type: "number" },
        { name: "deals_count", label: "Deals closed", type: "number" },
        { name: "facebook", label: "Facebook URL", type: "text" },
        { name: "instagram", label: "Instagram URL", type: "text" },
        { name: "linkedin", label: "LinkedIn URL", type: "text" },
        { name: "photo_url", label: "Profile photo", type: "image" },
        { name: "bio", label: "Biography", type: "textarea", full: true },
        { name: "is_active", label: "Show on website", type: "switch" },
      ]}
    />
  );
}
