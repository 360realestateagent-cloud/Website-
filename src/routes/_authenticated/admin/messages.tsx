import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager, type Row } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/messages")({
  component: MessagesPage,
  head: () => ({ meta: [{ title: "Messages | 360 Admin" }, { name: "robots", content: "noindex" }] }),
});

function MessagesPage() {
  return (
    <ResourceManager
      table="contact_messages"
      title="Contact messages"
      subtitle="Messages sent from the website contact form."
      canCreate={false}
      columns={[
        { name: "name", label: "Name" },
        { name: "email", label: "Email" },
        { name: "subject", label: "Subject" },
        { name: "message", label: "Message" },
        { name: "is_read", label: "Read", render: (r: Row) => (r["is_read"] ? "Yes" : "No") },
        {
          name: "created_at",
          label: "Received",
          render: (r: Row) => new Date(String(r["created_at"])).toLocaleString(),
        },
      ]}
      fields={[
        { name: "is_read", label: "Mark as read", type: "switch" },
        { name: "is_archived", label: "Archive", type: "switch" },
      ]}
    />
  );
}
