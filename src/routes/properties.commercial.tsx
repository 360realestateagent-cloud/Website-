import { createFileRoute } from "@tanstack/react-router";
import { PropertyMarketplace } from "@/components/properties/PropertyMarketplace";
export const Route = createFileRoute("/properties/commercial")({
  component: () => (
    <PropertyMarketplace
      type="commercial"
      title="Discover Commercial Properties"
      subtitle="Find offices, retail spaces, warehouses, hotels and commercial investments."
    />
  ),
});
