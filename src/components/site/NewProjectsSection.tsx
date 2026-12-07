import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/projects";
/* eslint-disable @typescript-eslint/no-explicit-any -- table is introduced by the pending migration */
const db = supabase as any;
export function NewProjectsSection() {
  const query = useQuery({
    queryKey: ["homepage-new-projects"],
    queryFn: async () => {
      const { data, error } = await db
        .from("new_projects")
        .select("*, agents(id,name,photo_url,phone,whatsapp,email,role_title)")
        .eq("published", true)
        .order("featured", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(4);
      if (error) throw error;
      return (data || []) as Project[];
    },
  });
  return (
    <section className="section-pad surface-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Investment Opportunities"
          title="New & Upcoming Projects"
          subtitle="Explore the latest developments published by our property team."
        />
        {query.isLoading ? (
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] animate-pulse rounded-3xl bg-muted" />
            ))}
          </div>
        ) : query.data?.length ? (
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {query.data.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl border border-dashed border-gold/30 p-12 text-center text-sm text-muted-foreground">
            Published projects will appear here.
          </div>
        )}
        <div className="mt-12 text-center">
          <Button asChild variant="dark" size="lg">
            <a href="/new-projects">View All Projects</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
