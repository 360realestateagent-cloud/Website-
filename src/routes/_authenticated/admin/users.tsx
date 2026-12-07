import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager, type Row } from "@/components/admin/ResourceManager";
import { useRows } from "@/lib/admin";

export const Route = createFileRoute("/_authenticated/admin/users")({
  component: UsersPage,
  head: () => ({ meta: [{ title: "Users | 360 Admin" }, { name: "robots", content: "noindex" }] }),
});

function UsersPage() {
  const { data: roles = [] } = useRows("user_roles", { order: "created_at" });
  const roleOf = (id: unknown) =>
    (roles as Row[]).find((r) => r["user_id"] === id)?.["role"] ?? "user";

  return (
    <div className="space-y-12">
      <ResourceManager
        table="profiles"
        title="Users"
        subtitle="Registered accounts and their contact details."
        canCreate={false}
        columns={[
          { name: "full_name", label: "Name" },
          { name: "email", label: "Email" },
          { name: "phone", label: "Phone" },
          { name: "role", label: "Role", render: (r: Row) => String(roleOf(r["id"])) },
          { name: "is_active", label: "Active", render: (r: Row) => (r["is_active"] ? "Yes" : "No") },
        ]}
        fields={[
          { name: "full_name", label: "Full name", type: "text" },
          { name: "phone", label: "Phone", type: "text" },
          { name: "whatsapp", label: "WhatsApp", type: "text" },
          { name: "avatar_url", label: "Avatar", type: "image" },
          { name: "is_active", label: "Account active", type: "switch" },
        ]}
      />

      <ResourceManager
        table="user_roles"
        title="Roles"
        subtitle="Grant admin or agent permissions by pasting a user ID from the table above."
        columns={[
          { name: "user_id", label: "User ID" },
          { name: "role", label: "Role" },
        ]}
        defaults={{ role: "user" }}
        fields={[
          { name: "user_id", label: "User ID", type: "text", required: true, full: true },
          {
            name: "role",
            label: "Role",
            type: "select",
            options: ["admin", "agent", "user"].map((v) => ({ label: v, value: v })),
          },
        ]}
      />
    </div>
  );
}
