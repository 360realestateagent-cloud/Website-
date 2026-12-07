import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CalendarDays, Mail, MapPin, MessageCircle, Phone, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/site/Navbar";
import { Footer, FloatingActions } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { type Project, projectImage, projectPrice } from "@/lib/projects";
import { telLink, useSiteSettings, waLink } from "@/lib/settings";

/* eslint-disable @typescript-eslint/no-explicit-any -- table is introduced by the pending migration */
const db = supabase as any;
export const Route = createFileRoute("/new-projects/$slug")({ component: ProjectDetails });
function ProjectDetails() {
  const { slug } = Route.useParams();
  const { settings } = useSiteSettings();
  const query = useQuery({
    queryKey: ["new-project", slug],
    queryFn: async () => {
      const { data, error } = await db
        .from("new_projects")
        .select("*, agents(id,name,photo_url,phone,whatsapp,email,role_title)")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();
      if (error) throw error;
      return data as Project | null;
    },
  });
  const similar = useQuery({
    queryKey: ["similar-projects", query.data?.id],
    enabled: !!query.data,
    queryFn: async () => {
      const { data, error } = await db
        .from("new_projects")
        .select("*, agents(id,name,photo_url,phone,whatsapp,email,role_title)")
        .eq("published", true)
        .eq("project_type", query.data!.project_type)
        .neq("id", query.data!.id)
        .limit(4);
      if (error) throw error;
      return data as Project[];
    },
  });
  if (query.isLoading)
    return (
      <div className="grid min-h-dvh place-items-center bg-gradient-dark">
        <div className="size-12 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  const p = query.data;
  if (!p)
    return (
      <div className="grid min-h-dvh place-items-center">
        <h1 className="text-2xl font-bold">Project not found</h1>
      </div>
    );
  const gallery = p.images?.length ? p.images : [projectImage(p)].filter(Boolean);
  const agent = p.agents;
  const phone = agent?.phone || settings.phones[0] || "";
  const whatsapp = agent?.whatsapp || settings.whatsapp_number;
  const email = agent?.email || settings.email;
  return (
    <div className="min-h-dvh bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="grid gap-3 lg:grid-cols-3">
            {gallery.length ? (
              gallery.slice(0, 5).map((src, i) => (
                <div
                  key={src + i}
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
              <div className="grid min-h-96 place-items-center rounded-3xl bg-muted lg:col-span-3">
                No images available
              </div>
            )}
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
            <article>
              <div className="flex gap-2">
                <span className="rounded-full bg-gradient-gold px-3 py-1 text-xs font-bold text-charcoal">
                  {p.status}
                </span>
                {p.featured && (
                  <span className="rounded-full bg-charcoal px-3 py-1 text-xs font-bold text-gold">
                    Featured
                  </span>
                )}
              </div>
              <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{p.title}</h1>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-gold">
                By {p.developer || "Developer information pending"}
              </p>
              <p className="mt-4 flex gap-2 text-muted-foreground">
                <MapPin className="text-gold" />
                {p.location || [p.address, p.city, p.district].filter(Boolean).join(", ")}
              </p>
              <p className="mt-5 text-3xl font-bold text-gradient-gold">{projectPrice(p)}</p>
              <div className="mt-7 flex flex-wrap gap-6 border-y py-5 text-sm">
                <span className="flex gap-2">
                  <Users className="text-gold" />
                  {p.available_units ?? "—"} of {p.total_units ?? "—"} units available
                </span>
                <span className="flex gap-2">
                  <CalendarDays className="text-gold" />
                  {p.completion_date
                    ? new Date(p.completion_date).toLocaleDateString("en-LK", {
                        month: "long",
                        year: "numeric",
                      })
                    : "Completion TBA"}
                </span>
              </div>
              <h2 className="mt-8 text-xl font-semibold">About the Project</h2>
              <p className="mt-3 whitespace-pre-line leading-7 text-muted-foreground">
                {p.description || "Contact our team for full project information."}
              </p>
              {p.amenities?.length > 0 && (
                <>
                  <h2 className="mt-8 text-xl font-semibold">Amenities</h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.amenities.map((a) => (
                      <span
                        key={a}
                        className="rounded-full border border-gold/30 px-3 py-1 text-sm"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </>
              )}
              {p.latitude && p.longitude && (
                <iframe
                  title="Project location"
                  loading="lazy"
                  className="mt-8 h-80 w-full rounded-3xl border"
                  src={`https://www.google.com/maps?q=${p.latitude},${p.longitude}&output=embed`}
                />
              )}
            </article>
            <aside>
              <div className="sticky top-28 rounded-3xl border border-gold/25 bg-card p-6 shadow-luxe">
                <h2 className="text-xl font-semibold">Request Information</h2>
                {agent && (
                  <div className="mt-5 flex items-center gap-3">
                    {agent.photo_url && (
                      <img
                        src={agent.photo_url}
                        alt={agent.name}
                        className="size-14 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="font-medium">{agent.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {agent.role_title || "Project Advisor"}
                      </p>
                    </div>
                  </div>
                )}
                <div className="mt-6 grid gap-3">
                  <Button asChild className="bg-gradient-gold text-charcoal">
                    <a href={telLink(phone)}>
                      <Phone />
                      Call
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a
                      href={waLink(whatsapp, `Hello, I would like information about ${p.title}`)}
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
              </div>
            </aside>
          </div>
          {!!similar.data?.length && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold">Similar Projects</h2>
              <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                {similar.data.map((x, i) => (
                  <ProjectCard key={x.id} project={x} index={i} />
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
