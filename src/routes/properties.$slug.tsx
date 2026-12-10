import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Bath, BedDouble, Mail, MapPin, Maximize, MessageCircle, Phone } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/site/Navbar";
import { Footer, FloatingActions } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ACTIVE_PROPERTY_STATUSES,
  type Property,
  propertyArea,
  propertyPrice,
} from "@/lib/properties";
import { useSiteSettings, waLink, telLink } from "@/lib/settings";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { toast } from "sonner";

/* eslint-disable @typescript-eslint/no-explicit-any -- relation shape includes pending marketplace columns */

const db = supabase as any;
export const Route = createFileRoute("/properties/$slug")({ component: PropertyDetails });
function PropertyDetails() {
  const { slug } = Route.useParams();
  const { settings } = useSiteSettings();
  const [sending, setSending] = useState(false);
  const query = useQuery({
    queryKey: ["property", slug],
    queryFn: async () => {
      const property = db
        .from("properties")
        .select("*, agents(id,name,photo_url,phone,whatsapp,email,role_title,bio)")
        .in("status", [...ACTIVE_PROPERTY_STATUSES, "sold", "rented"]);
      const isId = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(slug);
      const { data, error } = await (
        isId ? property.or(`slug.eq.${slug},id.eq.${slug}`) : property.eq("slug", slug)
      ).maybeSingle();
      if (error) throw error;
      return data as Property | null;
    },
  });
  const similar = useQuery({
    queryKey: ["similar", query.data?.id],
    enabled: !!query.data,
    queryFn: async () => {
      const p = query.data!;
      const { data, error } = await db
        .from("properties")
        .select("*, agents(id,name,photo_url,phone,whatsapp,email,role_title,bio)")
        .eq("listing_type", p.listing_type)
        .in("status", ACTIVE_PROPERTY_STATUSES)
        .neq("id", p.id)
        .limit(4);
      if (error) throw error;
      return data as Property[];
    },
  });
  if (query.isLoading)
    return (
      <div className="grid min-h-dvh place-items-center bg-gradient-dark">
        <div className="h-14 w-14 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  const p = query.data;
  if (!p)
    return (
      <div className="grid min-h-dvh place-items-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Property not found</h1>
          <Button asChild className="mt-5">
            <a href="/">Back home</a>
          </Button>
        </div>
      </div>
    );
  const agent = p.agents;
  const whatsapp = agent?.whatsapp || settings.whatsapp_number;
  const phone = agent?.phone || settings.phones[0];
  const email = agent?.email || settings.email;
  async function request(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    const fd = new FormData(e.currentTarget);
    const { error } = await db.from("inquiries").insert({
      property_id: p!.id,
      agent_id: p!.agent_id,
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      message: fd.get("message"),
    });
    setSending(false);
    if (error) toast.error(error.message);
    else {
      toast.success("Viewing request sent");
      e.currentTarget.reset();
    }
  }
  return (
    <div className="min-h-dvh bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="grid gap-3 lg:grid-cols-3">
            {p.images?.length ? (
              p.images.map((src, i) => (
                <div
                  key={src}
                  className={`overflow-hidden rounded-2xl bg-muted ${i === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}
                >
                  <img
                    src={src}
                    alt={`${p.title} ${i + 1}`}
                    className="size-full min-h-56 object-cover"
                  />
                </div>
              ))
            ) : (
              <div className="grid min-h-96 place-items-center rounded-3xl bg-muted text-muted-foreground lg:col-span-3">
                No images available
              </div>
            )}
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
            <article>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-gradient-gold px-3 py-1 text-xs font-bold uppercase text-charcoal">
                  {p.listing_type}
                </span>
                {p.featured && (
                  <span className="rounded-full bg-charcoal px-3 py-1 text-xs font-bold uppercase text-gold">
                    Featured
                  </span>
                )}
              </div>
              <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{p.title}</h1>
              <p className="mt-3 flex items-center gap-2 text-muted-foreground">
                <MapPin className="size-4 text-gold" />
                {[p.address, p.city, p.district].filter(Boolean).join(", ")}
              </p>
              <p className="mt-5 text-3xl font-bold text-gradient-gold">{propertyPrice(p)}</p>
              <div className="mt-7 flex flex-wrap gap-6 border-y border-border py-5 text-sm">
                {(p.bedrooms || 0) > 0 && (
                  <span className="flex gap-2">
                    <BedDouble className="text-gold" />
                    {p.bedrooms} Bedrooms
                  </span>
                )}
                {(p.bathrooms || 0) > 0 && (
                  <span className="flex gap-2">
                    <Bath className="text-gold" />
                    {p.bathrooms} Bathrooms
                  </span>
                )}
                <span className="flex gap-2">
                  <Maximize className="text-gold" />
                  {propertyArea(p)}
                </span>
              </div>
              <h2 className="mt-8 text-xl font-semibold">About this property</h2>
              <p className="mt-3 whitespace-pre-line leading-7 text-muted-foreground">
                {p.description || "Contact the assigned agent for complete property information."}
              </p>
              {p.latitude && p.longitude && (
                <iframe
                  title="Property location"
                  className="mt-8 h-80 w-full rounded-3xl border"
                  loading="lazy"
                  src={`https://www.google.com/maps?q=${p.latitude},${p.longitude}&output=embed`}
                />
              )}
            </article>
            <aside>
              <div className="sticky top-28 rounded-3xl border border-gold/25 bg-card p-6 shadow-luxe">
                {agent && (
                  <div className="flex items-center gap-4">
                    {agent.photo_url ? (
                      <img
                        src={agent.photo_url}
                        alt={agent.name}
                        className="size-16 rounded-full object-cover"
                      />
                    ) : (
                      <div className="size-16 rounded-full bg-muted" />
                    )}
                    <div>
                      <h2 className="font-semibold">{agent.name}</h2>
                      <p className="text-sm text-muted-foreground">
                        {agent.role_title || "Property Agent"}
                      </p>
                    </div>
                  </div>
                )}
                <div className="mt-5 grid gap-2">
                  <Button asChild className="bg-gradient-gold text-charcoal">
                    <a href={telLink(phone || "")}>
                      <Phone />
                      Call Agent
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a
                      href={waLink(whatsapp, `Hello, I’m interested in ${p.title}`)}
                      target="_blank"
                    >
                      <MessageCircle />
                      WhatsApp
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={`mailto:${email}?subject=${encodeURIComponent(p.title)}`}>
                      <Mail />
                      Email
                    </a>
                  </Button>
                </div>
                <form onSubmit={request} className="mt-7 space-y-3">
                  <h3 className="font-semibold">Request a Viewing</h3>
                  <Input name="name" placeholder="Your name" required />
                  <Input name="email" type="email" placeholder="Email" required />
                  <Input name="phone" placeholder="Phone" />
                  <textarea
                    name="message"
                    required
                    defaultValue={`I would like to arrange a viewing for ${p.title}.`}
                    className="min-h-24 w-full rounded-md border border-input bg-background p-3 text-sm"
                  />
                  <Button disabled={sending} className="w-full">
                    {sending ? "Sending…" : "Request Viewing"}
                  </Button>
                </form>
              </div>
            </aside>
          </div>
          {!!similar.data?.length && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold">Similar Properties</h2>
              <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                {similar.data.map((x, i) => (
                  <PropertyCard key={x.id} property={x} index={i} />
                ))}
              </div>
            </section>
          )}
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
