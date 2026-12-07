import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager, type Row } from "@/components/admin/ResourceManager";
import { useRows } from "@/lib/admin";

export const Route = createFileRoute("/_authenticated/admin/locations")({
  component: LocationsPage,
  head: () => ({ meta: [{ title: "Locations | 360 Admin" }, { name: "robots", content: "noindex" }] }),
});

function LocationsPage() {
  const { data: districts = [] } = useRows("districts", { order: "name", ascending: true });
  const districtName = (id: unknown) =>
    (districts as Row[]).find((d) => d["id"] === id)?.["name"] ?? "—";

  return (
    <div className="space-y-12">
      <ResourceManager
        table="districts"
        title="Districts"
        subtitle="Top-level regions used in search filters."
        order="name"
        columns={[{ name: "name", label: "District" }]}
        fields={[{ name: "name", label: "District name", type: "text", required: true }]}
      />

      <ResourceManager
        table="cities"
        title="Cities"
        subtitle="Cities and towns inside each district."
        order="name"
        columns={[
          { name: "name", label: "City" },
          {
            name: "district_id",
            label: "District",
            render: (r: Row) => String(districtName(r["district_id"])),
          },
        ]}
        fields={[
          { name: "name", label: "City name", type: "text", required: true },
          {
            name: "district_id",
            label: "District",
            type: "select",
            options: (districts as Row[]).map((d) => ({
              label: String(d["name"]),
              value: String(d["id"]),
            })),
          },
        ]}
      />
    </div>
  );
}
