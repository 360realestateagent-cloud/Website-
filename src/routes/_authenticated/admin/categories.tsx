import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager, type Row } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/categories")({
  component: CategoriesPage,
  head: () => ({ meta: [{ title: "Categories | 360 Admin" }, { name: "robots", content: "noindex" }] }),
});

function CategoriesPage() {
  return (
    <ResourceManager
      table="categories"
      title="Categories"
      subtitle="Property categories shown across the website."
      order="sort_order"
      columns={[
        { name: "name", label: "Name" },
        { name: "slug", label: "Slug" },
        { name: "icon", label: "Icon" },
        { name: "sort_order", label: "Order" },
      ]}
      defaults={{ sort_order: 0 }}
      fields={[
        { name: "name", label: "Name", type: "text", required: true },
        { name: "slug", label: "Slug", type: "text", required: true },
        { name: "icon", label: "Lucide icon name", type: "text", placeholder: "Home" },
        { name: "sort_order", label: "Sort order", type: "number" },
      ]}
      transform={(v: Row) => ({
        ...v,
        slug:
          v["slug"] ||
          String(v["name"] ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        sort_order: v["sort_order"] ?? 0,
      })}
    />
  );
}
