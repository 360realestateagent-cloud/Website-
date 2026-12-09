import {
  Building2,
  Home,
  Hotel,
  LandPlot,
  Briefcase,
  Palmtree,
  Store,
  TrendingUp,
  ShieldCheck,
  Users,
  Award,
  Handshake,
  Headphones,
} from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { usePropertyCategories } from "@/lib/properties";
import type { LucideIcon } from "lucide-react";

const categoryIcons = new Map<string, LucideIcon>([
  ["houses", Home],
  ["home", Home],
  ["apartments", Building2],
  ["building2", Building2],
  ["lands", LandPlot],
  ["agriculture", LandPlot],
  ["landplot", LandPlot],
  ["villas", Palmtree],
  ["palmtree", Palmtree],
  ["treepalm", Palmtree],
  ["commercial", Store],
  ["shops", Store],
  ["store", Store],
  ["hotels", Hotel],
  ["hotel", Hotel],
  ["office", Briefcase],
  ["offices", Briefcase],
  ["briefcase", Briefcase],
  ["investments", TrendingUp],
  ["trendingup", TrendingUp],
]);

const reasons = [
  {
    title: "Trusted Agents",
    desc: "Licensed advisors who know every street, not just every listing.",
    icon: Users,
  },
  {
    title: "Verified Properties",
    desc: "Deeds, ownership and photos checked before a listing goes live.",
    icon: ShieldCheck,
  },
  {
    title: "Secure Transactions",
    desc: "Legal partners guide every payment and handover safely.",
    icon: Handshake,
  },
  {
    title: "10+ Years Experience",
    desc: "A decade serving buyers, sellers and overseas investors.",
    icon: Award,
  },
  {
    title: "850+ Successful Deals",
    desc: "From first homes in Ja-Ela to beachfront estates in Galle.",
    icon: TrendingUp,
  },
  {
    title: "Professional Support",
    desc: "Call or WhatsApp our team seven days a week.",
    icon: Headphones,
  },
];

export function Categories() {
  const { data: categories = [] } = usePropertyCategories();

  if (categories.length === 0) return null;

  return (
    <section className="section-pad surface-alt hidden md:block">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Browse"
          title="Explore by Category"
          subtitle="From starter apartments to landmark commercial floors — start where it matters to you."
        />
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {categories.map((c, i) => {
            const iconName = c.icon?.toLowerCase().replace(/[^a-z0-9]/g, "") ?? "";
            const Icon = categoryIcons.get(iconName) ?? categoryIcons.get(c.slug) ?? Building2;

            return (
              <Reveal key={c.id} delay={i * 0.05}>
                <div className="card-lift group flex w-full flex-col items-center gap-3 rounded-2xl border border-border bg-card px-4 py-7 text-center">
                  <span className="grid size-14 place-items-center rounded-2xl bg-accent text-gold transition-all duration-500 group-hover:bg-gradient-gold group-hover:text-primary-foreground">
                    <Icon className="size-6" />
                  </span>
                  <span className="text-sm font-semibold text-foreground">{c.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {c.count} {c.count === 1 ? "listing" : "listings"}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  return (
    <section className="section-pad bg-gradient-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          invert
          eyebrow="Why 360"
          title="A Standard of Service You Can Feel"
          subtitle="We built the agency we wished existed — transparent, fast and genuinely on your side."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.07}>
              <div className="card-lift h-full rounded-3xl glass-dark p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-gold/15 text-gold">
                  <r.icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-charcoal-foreground">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-foreground/70">{r.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
