import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager, type Row } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/blog")({
  component: BlogPage,
  head: () => ({ meta: [{ title: "Blog | 360 Admin" }, { name: "robots", content: "noindex" }] }),
});

function BlogPage() {
  return (
    <ResourceManager
      table="blog_posts"
      title="Blog posts"
      subtitle="Publish market insights and buying guides with full SEO control."
      columns={[
        {
          name: "title",
          label: "Post",
          render: (r: Row) => (
            <div className="flex items-center gap-3">
              {r["cover_image"] ? (
                <img src={r["cover_image"]} alt="" className="h-10 w-14 rounded-md object-cover" />
              ) : (
                <div className="h-10 w-14 rounded-md bg-muted" />
              )}
              <span className="truncate font-medium">{r["title"]}</span>
            </div>
          ),
        },
        { name: "category", label: "Category" },
        {
          name: "published",
          label: "Published",
          render: (r: Row) => (r["published"] ? "Live" : "Draft"),
        },
        {
          name: "created_at",
          label: "Created",
          render: (r: Row) => new Date(String(r["created_at"])).toLocaleDateString(),
        },
      ]}
      defaults={{ published: false, featured: false, tags: [] }}
      fields={[
        { name: "title", label: "Title", type: "text", required: true, full: true },
        { name: "slug", label: "Slug", type: "text" },
        { name: "category", label: "Category", type: "text" },
        { name: "author", label: "Author", type: "text" },
        { name: "published_at", label: "Publication date", type: "text" },
        { name: "excerpt", label: "Excerpt", type: "textarea", full: true },
        { name: "content", label: "Content", type: "textarea", full: true },
        { name: "cover_image", label: "Cover image", type: "image", full: true },
        { name: "tags", label: "Tags", type: "tags", full: true },
        { name: "seo_title", label: "SEO title", type: "text" },
        { name: "seo_description", label: "SEO description", type: "text" },
        { name: "published", label: "Published", type: "switch" },
        { name: "featured", label: "Featured", type: "switch" },
      ]}
      transform={(v: Row) => ({
        ...v,
        slug:
          v["slug"] ||
          String(v["title"] ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
        published_at: v["published"]
          ? (v["published_at"] ? new Date(String(v["published_at"])).toISOString() : new Date().toISOString())
          : null,
      })}
    />
  );
}
