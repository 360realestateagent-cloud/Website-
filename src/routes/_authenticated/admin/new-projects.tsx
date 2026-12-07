import { createFileRoute } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { ResourceManager, type Row } from "@/components/admin/ResourceManager";
import { useRows } from "@/lib/admin";
export const Route = createFileRoute("/_authenticated/admin/new-projects")({
  component: AdminProjects,
  head: () => ({
    meta: [{ title: "New Projects | 360 Admin" }, { name: "robots", content: "noindex" }],
  }),
});
function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
function AdminProjects() {
  const { data: agents = [] } = useRows("agents", { order: "name", ascending: true });
  return (
    <ResourceManager
      table="new_projects"
      title="New Projects"
      subtitle="Create, publish and feature upcoming property developments."
      bucket="project-images"
      columns={[
        {
          name: "title",
          label: "Project",
          render: (r: Row) => (
            <div className="flex items-center gap-3">
              {r["featured_image"] || r["images"]?.[0] ? (
                <img
                  src={r["featured_image"] || r["images"][0]}
                  alt=""
                  className="h-10 w-14 rounded-md object-cover"
                />
              ) : (
                <div className="h-10 w-14 rounded-md bg-muted" />
              )}
              <span className="font-medium">{r["title"]}</span>
            </div>
          ),
        },
        { name: "developer", label: "Developer" },
        { name: "city", label: "Location" },
        {
          name: "status",
          label: "Status",
          render: (r: Row) => <Badge variant="outline">{r["status"]}</Badge>,
        },
        {
          name: "published",
          label: "Published",
          render: (r: Row) => (
            <Badge className={r["published"] ? "bg-gradient-gold text-charcoal" : ""}>
              {r["published"] ? "Published" : "Draft"}
            </Badge>
          ),
        },
      ]}
      defaults={{
        status: "Upcoming",
        currency: "LKR",
        published: false,
        featured: false,
        images: [],
        amenities: [],
      }}
      fields={[
        { name: "title", label: "Title", type: "text", required: true, full: true },
        { name: "slug", label: "Slug", type: "text" },
        { name: "description", label: "Description", type: "textarea", full: true },
        { name: "developer", label: "Developer", type: "text" },
        {
          name: "project_type",
          label: "Project type",
          type: "select",
          options: [
            "Apartment",
            "Villa",
            "Townhouse",
            "Land",
            "Commercial",
            "Mixed Development",
          ].map((value) => ({ label: value, value })),
        },
        {
          name: "status",
          label: "Project status",
          type: "select",
          options: ["Upcoming", "Launching Soon", "Under Construction", "Completed"].map(
            (value) => ({ label: value, value }),
          ),
        },
        { name: "price_from", label: "Price from", type: "number" },
        { name: "price_to", label: "Price to", type: "number" },
        { name: "currency", label: "Currency", type: "text" },
        { name: "location", label: "Location name", type: "text" },
        { name: "district", label: "District", type: "text" },
        { name: "city", label: "City", type: "text" },
        { name: "address", label: "Address", type: "text", full: true },
        { name: "latitude", label: "Latitude", type: "number" },
        { name: "longitude", label: "Longitude", type: "number" },
        { name: "total_units", label: "Total units", type: "number" },
        { name: "available_units", label: "Available units", type: "number" },
        { name: "completion_date", label: "Completion date (YYYY-MM-DD)", type: "text" },
        { name: "featured_image", label: "Featured image", type: "image", full: true },
        { name: "images", label: "Project gallery", type: "images", full: true },
        { name: "amenities", label: "Amenities", type: "tags", full: true },
        {
          name: "agent_id",
          label: "Assigned agent",
          type: "select",
          options: (agents as Row[]).map((a) => ({
            label: String(a["name"]),
            value: String(a["id"]),
          })),
        },
        { name: "published", label: "Published", type: "switch" },
        { name: "featured", label: "Featured", type: "switch" },
      ]}
      transform={(values) => ({
        ...values,
        slug: values["slug"] || slugify(String(values["title"] || "")),
      })}
    />
  );
}
