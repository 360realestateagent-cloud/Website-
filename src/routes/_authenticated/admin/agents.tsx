import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager, type Row } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/agents")({
  component: AgentsPage,
  head: () => ({ meta: [{ title: "Agents | 360 Admin" }, { name: "robots", content: "noindex" }] }),
});

function AgentsPage() {
  return (
    <ResourceManager
      table="agents"
      title="Agents"
      subtitle="Your property advisors, their contact details and public profiles."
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
