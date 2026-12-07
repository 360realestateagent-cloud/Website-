import { createFileRoute } from "@tanstack/react-router";
import { PropertyMarketplace } from "@/components/properties/PropertyMarketplace";
export const Route = createFileRoute("/properties/buy")({
  component: () => (
    <PropertyMarketplace
      type="sale"
      title="Find Properties for Sale in Sri Lanka"
      subtitle="Explore verified homes, villas, apartments and land offered by trusted agents."
    />
  ),
});
