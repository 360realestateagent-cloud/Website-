import { MapPin } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { locations } from "@/data/site";
import agent1Image from "@/assets/agents/agent-1-grey-suit.png";
import profMenakaImage from "@/assets/agents/prof-menaka-kodisinghe.jpeg";
import agent3Image from "@/assets/agents/agent-3-white-shirt.png";
import salaniImage from "@/assets/agents/salani-gunasinha.png";

const staticAgents = [
  {
    name: "Nuwan Gunasekaa",
    position: "Managing Director/CEO",
    image: agent1Image,
    imagePosition: "object-top",
  },
  {
    name: "Prof. Menaka Kodisinghe",
    position: "Consultant",
    image: profMenakaImage,
    imagePosition: "object-top",
  },
  {
    name: "Salani Gunasinha",
    position: "Customer Care Executive",
    image: agent3Image,
    imagePosition: "object-top",
  },
  {
    name: "Salani Gunasinha",
    position: "Customer Care Executive",
    image: salaniImage,
    imagePosition: "object-top",
  },
];

export function Locations() {
  return (
    <section className="section-pad bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Where"
          title="Popular Locations"
          subtitle="Colombo, Galle, Kandy, Ja-Ela, Negombo, Matara and Kurunegala — our strongest markets."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((location, index) => (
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
                  <p className="text-xs text-gold">{location.count}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Agents() {
  return (
    <section className="section-pad surface-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The Team"
          title="Meet Our Expert Agents"
          subtitle="Professional property guidance backed by local market experience."
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {staticAgents.map((agent, index) => (
            <Reveal key={`${agent.name}-${agent.image}`} delay={index * 0.08} className="h-full">
              <article className="group h-full overflow-hidden rounded-3xl border border-gold/35 bg-card text-center shadow-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:border-gold hover:shadow-gold motion-reduce:transform-none motion-reduce:transition-none">
                <div className="aspect-4/5 overflow-hidden bg-charcoal">
                  <img
                    src={agent.image}
                    alt={`${agent.name}, ${agent.position}`}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className={`size-full object-cover ${agent.imagePosition} transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none`}
                  />
                </div>
                <div className="border-t border-gold/25 bg-charcoal px-5 py-6">
                  <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
                  <p className="mt-1.5 text-sm text-gold">{agent.position}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
