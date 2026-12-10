import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager, type Row } from "@/components/admin/ResourceManager";
import { useRows } from "@/lib/admin";
import { ACTIVE_PROPERTY_STATUSES } from "@/lib/properties";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_authenticated/admin/properties")({
  component: PropertiesPage,
  head: () => ({
    meta: [{ title: "Properties | 360 Admin" }, { name: "robots", content: "noindex" }],
  }),
});

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function PropertiesPage() {
  const { data: categories = [] } = useRows("categories", { order: "sort_order", ascending: true });
  const { data: agents = [] } = useRows("agents", { order: "name", ascending: true });

  return (
    <ResourceManager
      table="properties"
      title="Properties"
      subtitle="Add, edit and publish listings with photos, 360 tours and map links."
      bucket="property-images"
      columns={[
        {
          name: "title",
          label: "Listing",
          render: (r: Row) => (
            <div className="flex items-center gap-3">
              {Array.isArray(r["images"]) && r["images"][0] ? (
                <img src={r["images"][0]} alt="" className="h-10 w-14 rounded-md object-cover" />
              ) : (
                <div className="h-10 w-14 rounded-md bg-muted" />
              )}
              <span className="truncate font-medium">{r["title"]}</span>
            </div>
          ),
        },
        {
          name: "city",
          label: "Location",
          render: (r: Row) => [r["city"], r["district"]].filter(Boolean).join(", ") || "—",
        },
        {
          name: "price",
          label: "Price",
          render: (r: Row) =>
            r["price_label"] || (r["price"] ? `Rs. ${Number(r["price"]).toLocaleString()}` : "—"),
        },
        {
          name: "listing_type",
          label: "Type",
          render: (r: Row) => <Badge variant="secondary">{r["listing_type"]}</Badge>,
        },
        {
          name: "status",
          label: "Status",
          render: (r: Row) => (
            <Badge
              className={
                ACTIVE_PROPERTY_STATUSES.includes(r["status"])
                  ? "bg-gradient-gold text-charcoal"
                  : ""
              }
              variant={ACTIVE_PROPERTY_STATUSES.includes(r["status"]) ? "default" : "outline"}
            >
              {r["status"]}
            </Badge>
          ),
        },
        { name: "views", label: "Views" },
      ]}
      defaults={{
        listing_type: "sale",
        status: "published",
        featured: false,
        verified: false,
        images: [],
        amenities: [],
      }}
      fields={[
        { name: "title", label: "Title", type: "text", required: true, full: true },
        { name: "slug", label: "Slug (url)", type: "text", placeholder: "auto-friendly-url" },
        {
          name: "listing_type",
          label: "Listing type",
          type: "select",
          options: [
            { label: "For sale", value: "sale" },
            { label: "For rent", value: "rent" },
            { label: "Commercial", value: "commercial" },
          ],
        },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: ["draft", "pending", "published", "approved", "sold", "rented", "inactive"].map(
            (v) => ({
              label: v,
              value: v,
            }),
          ),
        },
        {
          name: "category_id",
          label: "Category",
          type: "select",
          options: (categories as Row[]).map((c) => ({
            label: String(c["name"]),
            value: String(c["id"]),
          })),
        },
        {
          name: "property_type",
          label: "Property type",
          type: "text",
          placeholder: "House, Villa, Land…",
        },
        {
          name: "price",
          label: "Price (Rs.)",
          type: "number",
          step: 0.01,
          min: 0,
          max: 999_999_999_999.99,
        },
        { name: "currency", label: "Currency", type: "text", placeholder: "LKR" },
        {
          name: "price_label",
          label: "Price label",
          type: "text",
          placeholder: "Rs. 1,850,000 / month",
        },
        { name: "district", label: "District", type: "text" },
        { name: "city", label: "City", type: "text" },
        { name: "address", label: "Address", type: "text", full: true },
        { name: "bedrooms", label: "Bedrooms", type: "number", min: 0, max: 2_147_483_647 },
        { name: "bathrooms", label: "Bathrooms", type: "number", min: 0, max: 2_147_483_647 },
        { name: "parking", label: "Parking", type: "number", min: 0, max: 2_147_483_647 },
        { name: "area", label: "Area", type: "number", step: "any", min: 0 },
        { name: "area_unit", label: "Area unit", type: "text", placeholder: "sq ft" },
        {
          name: "latitude",
          label: "Latitude",
          type: "number",
          step: "any",
          min: -90,
          max: 90,
        },
        {
          name: "longitude",
          label: "Longitude",
          type: "number",
          step: "any",
          min: -180,
          max: 180,
        },
        { name: "furnished", label: "Furnished", type: "switch" },
        { name: "rent_period", label: "Rent period", type: "text", placeholder: "month" },
        { name: "land_size", label: "Land size", type: "text" },
        { name: "floor_area", label: "Floor area", type: "text" },
        {
          name: "agent_id",
          label: "Assigned agent",
          type: "select",
          options: (agents as Row[]).map((a) => ({
            label: String(a["name"]),
            value: String(a["id"]),
          })),
        },
        { name: "amenities", label: "Amenities", type: "tags", full: true },
        { name: "description", label: "Description", type: "textarea", full: true },
        { name: "images", label: "Gallery images", type: "images", full: true },
        { name: "floor_plan_url", label: "Floor plan URL", type: "text" },
        { name: "tour_360_url", label: "360 tour URL", type: "text" },
        { name: "youtube_url", label: "YouTube video URL", type: "text" },
        { name: "google_maps_url", label: "Google Maps URL", type: "text" },
        { name: "featured", label: "Featured on homepage", type: "switch" },
        { name: "verified", label: "Verified listing", type: "switch" },
      ]}
      transform={(values) => ({
        ...values,
        slug: values["slug"] || slugify(String(values["title"] ?? "")) || null,
        price: values["price"] ?? 0,
        currency: values["currency"] ?? "LKR",
        area_unit: values["area_unit"] ?? "sq ft",
      })}
    />
  );
}
