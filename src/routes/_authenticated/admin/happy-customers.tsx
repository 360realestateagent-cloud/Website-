import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/happy-customers")({
  component: HappyCustomersAdmin,
});

function HappyCustomersAdmin() {
  return (
    <ResourceManager
      table="happy_customers_gallery"
      bucket="happy-customers"
      order="sort_order"
      title="Trusted By Our Clients"
      subtitle="Upload handover photos — they appear instantly in the homepage slider."
      defaults={{ published: true, sort_order: 0 }}
      columns={[
        {
          name: "image_url",
          label: "Photo",
          render: (row) =>
            row["image_url"] ? (
              <img
                src={row["image_url"] as string}
                alt={(row["customer_name"] as string) ?? "Happy customer"}
                className="h-12 w-20 rounded-lg object-cover"
              />
            ) : (
              "—"
            ),
        },
        { name: "customer_name", label: "Customer" },
        { name: "location", label: "Location" },
        { name: "caption", label: "Caption" },
        { name: "sort_order", label: "Order" },
        {
          name: "published",
          label: "Published",
          render: (row) => (row["published"] ? "Yes" : "No"),
        },
      ]}
      fields={[
        { name: "image_url", label: "Photo", type: "image", full: true },
        { name: "customer_name", label: "Customer name", type: "text" },
        { name: "location", label: "Location", type: "text" },
        { name: "caption", label: "Caption", type: "textarea", full: true },
        { name: "sort_order", label: "Sort order", type: "number" },
        { name: "published", label: "Published", type: "switch" },
      ]}
    />
  );
}
