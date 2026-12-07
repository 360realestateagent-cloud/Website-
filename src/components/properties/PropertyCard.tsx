import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Bath, BedDouble, Building2, Heart, MapPin, Maximize } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Property, propertyArea, propertyImage, propertyPrice } from "@/lib/properties";

export function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.05, 0.3) }}
      className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-luxe"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-muted">
        {propertyImage(property) ? (
          <img
            src={propertyImage(property)}
            alt={property.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="grid size-full place-items-center text-muted-foreground">
            <Building2 className="size-10" />
          </div>
        )}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <div className="flex gap-2">
            {property.featured && (
              <span className="rounded-full bg-gradient-gold px-3 py-1 text-[10px] font-bold uppercase text-charcoal">
                Featured
              </span>
            )}
            <span className="rounded-full bg-charcoal/90 px-3 py-1 text-[10px] font-bold uppercase text-gold">
              {property.listing_type}
            </span>
          </div>
          <button
            aria-label={`Save ${property.title}`}
            className="grid size-9 place-items-center rounded-full bg-white/90 text-charcoal transition-colors hover:text-gold"
          >
            <Heart className="size-4" />
          </button>
        </div>
      </div>
      <div className="space-y-3 p-5">
        <p className="text-lg font-bold text-gradient-gold">{propertyPrice(property)}</p>
        <h3 className="line-clamp-2 min-h-12 font-semibold text-foreground">{property.title}</h3>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="size-3.5 text-gold" />{" "}
          {[property.city, property.district].filter(Boolean).join(", ") || "Sri Lanka"}
        </p>
        <div className="flex flex-wrap gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
          {(property.bedrooms || 0) > 0 && (
            <span className="flex items-center gap-1">
              <BedDouble className="size-4 text-gold" />
              {property.bedrooms}
            </span>
          )}
          {(property.bathrooms || 0) > 0 && (
            <span className="flex items-center gap-1">
              <Bath className="size-4 text-gold" />
              {property.bathrooms}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Maximize className="size-4 text-gold" />
            {propertyArea(property)}
          </span>
        </div>
        {property.agents?.name && (
          <p className="text-xs text-muted-foreground">Agent: {property.agents.name}</p>
        )}
        <Button asChild variant="goldOutline" className="w-full">
          <Link to="/properties/$slug" params={{ slug: property.slug || property.id }}>
            View Details
          </Link>
        </Button>
      </div>
    </motion.article>
  );
}
