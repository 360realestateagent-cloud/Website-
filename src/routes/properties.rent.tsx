import { createFileRoute } from "@tanstack/react-router";
import { PropertyMarketplace } from "@/components/properties/PropertyMarketplace";
export const Route = createFileRoute("/properties/rent")({
  component: () => (
    <PropertyMarketplace
      type="rent"
      title="Find Your Next Rental Property"
      subtitle="Discover quality long-term rentals in Sri Lanka’s most desirable locations."
    />
  ),
});
