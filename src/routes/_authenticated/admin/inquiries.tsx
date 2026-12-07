import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager, type Row } from "@/components/admin/ResourceManager";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_authenticated/admin/inquiries")({
  component: InquiriesPage,
  head: () => ({ meta: [{ title: "Inquiries | 360 Admin" }, { name: "robots", content: "noindex" }] }),
});

function InquiriesPage() {
  return (
    <ResourceManager
      table="inquiries"
      title="Property inquiries"
      subtitle="Leads submitted from listing pages. Reply and track their status."
      canCreate={false}
      columns={[
        { name: "name", label: "Name" },
        { name: "email", label: "Email" },
        { name: "phone", label: "Phone" },
        { name: "message", label: "Message" },
        {
          name: "status",
          label: "Status",
          render: (r: Row) => <Badge variant="outline">{r["status"]}</Badge>,
        },
        {
          name: "created_at",
          label: "Received",
          render: (r: Row) => new Date(String(r["created_at"])).toLocaleString(),
        },
      ]}
      fields={[
        {
          name: "status",
          label: "Status",
          type: "select",
          options: ["new", "assigned", "replied", "closed"].map((v) => ({ label: v, value: v })),
        },
        { name: "reply", label: "Internal reply / notes", type: "textarea", full: true },
      ]}
    />
  );
}
