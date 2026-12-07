import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager, type Row } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/reviews")({
  component: ReviewsPage,
  head: () => ({ meta: [{ title: "Reviews | 360 Admin" }, { name: "robots", content: "noindex" }] }),
});

function ReviewsPage() {
  return (
    <ResourceManager
      table="reviews"
      title="Reviews"
      subtitle="Approve customer testimonials before they appear on the website."
      columns={[
        { name: "name", label: "Name" },
        { name: "city", label: "City" },
        { name: "rating", label: "Rating" },
        { name: "content", label: "Review" },
        { name: "approved", label: "Approved", render: (r: Row) => (r["approved"] ? "Yes" : "No") },
      ]}
      defaults={{ rating: 5, approved: false, featured: false }}
      fields={[
        { name: "name", label: "Name", type: "text", required: true },
        { name: "city", label: "City", type: "text" },
        { name: "rating", label: "Rating (1-5)", type: "number" },
        { name: "content", label: "Review", type: "textarea", full: true },
        { name: "approved", label: "Approved", type: "switch" },
        { name: "featured", label: "Featured", type: "switch" },
      ]}
    />
  );
}
