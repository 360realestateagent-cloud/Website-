import { MapPin, UserRound } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { locations } from "@/data/site";
import { usePublicAgents } from "@/lib/agents";
import { useLocationListingCounts } from "@/lib/properties";

const locationNames = locations.map(({ name }) => name);

export function Locations() {
  const { data: listingCounts, isError } = useLocationListingCounts(locationNames);

  return (
    <section className="section-pad bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Where"
          title="Popular Locations"
          subtitle="Colombo, Galle, Kandy, Ja-Ela, Negombo, Matara and Kurunegala — our strongest markets."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((location, index) => {
            const count = listingCounts?.[location.name];
            return (
              <Reveal key={location.name} delay={index * 0.08}>
                <a
                  href="#"
                  className="card-lift group relative block aspect-3/4 overflow-hidden rounded-3xl"
                >
                  <img
                    src={location.image}
                    alt={`${location.name} property market`}
                    loading="lazy"
                    width={900}
                    height={1200}
                    className="size-full object-cover transition-transform duration-[900ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="flex items-center gap-1.5 text-lg font-bold text-charcoal-foreground">
                      <MapPin className="size-4 text-gold" /> {location.name}
                    </p>
                    <p className="text-xs text-gold">
                      {count === undefined
                        ? isError
                          ? "Listing count unavailable"
                          : "Loading listings…"
                        : `${count} ${count === 1 ? "listing" : "listings"}`}
                    </p>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Agents() {
  const { data: agents = [] } = usePublicAgents();

  if (agents.length === 0) return null;

  return (
    <section className="section-pad surface-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The Team"
          title="Meet Our Expert Agents"
          subtitle="Professional property guidance backed by local market experience."
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent, index) => (
            <Reveal key={agent.id} delay={(index % 4) * 0.08} className="h-full">
              <article className="group h-full overflow-hidden rounded-3xl border border-gold/35 bg-card text-center shadow-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:border-gold hover:shadow-gold motion-reduce:transform-none motion-reduce:transition-none">
                <div className="grid aspect-4/5 place-items-center overflow-hidden bg-charcoal">
                  {agent.photo_url ? (
                    <img
                      src={agent.photo_url}
                      alt={agent.name}
                      loading="lazy"
                      width={800}
                      height={1000}
                      className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                  ) : (
                    <UserRound aria-hidden="true" className="size-16 text-gold" />
                  )}
                </div>
                <div className="border-t border-gold/25 bg-charcoal px-5 py-6">
                  <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
                  {agent.role_title && (
                    <p className="mt-1.5 text-sm text-gold">{agent.role_title}</p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
