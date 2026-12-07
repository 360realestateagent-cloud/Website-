import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Building2, CalendarDays, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Project, projectImage, projectPrice } from "@/lib/projects";
export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.06, 0.3) }}
      className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-luxe"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-muted">
        {projectImage(project) ? (
          <img
            src={projectImage(project)}
            alt={project.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="grid size-full place-items-center">
            <Building2 className="size-10 text-muted-foreground" />
          </div>
        )}
        <div className="absolute inset-x-0 top-0 flex justify-between p-3">
          {project.featured ? (
            <span className="rounded-full bg-gradient-gold px-3 py-1 text-[10px] font-bold uppercase text-charcoal">
              Featured
            </span>
          ) : (
            <span />
          )}
          <span className="rounded-full bg-charcoal/90 px-3 py-1 text-[10px] font-bold uppercase text-gold">
            {project.status}
          </span>
        </div>
      </div>
      <div className="space-y-3 p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-gold">
          {project.developer || "360 Real Estate"}
        </p>
        <h3 className="line-clamp-2 min-h-12 text-lg font-semibold">{project.title}</h3>
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="size-4 text-gold" />
          {project.location ||
            [project.city, project.district].filter(Boolean).join(", ") ||
            "Sri Lanka"}
        </p>
        <p className="text-lg font-bold text-gradient-gold">{projectPrice(project)}</p>
        <div className="flex flex-wrap gap-4 border-t pt-3 text-xs text-muted-foreground">
          <span className="flex gap-1">
            <CalendarDays className="size-4 text-gold" />
            {project.completion_date
              ? new Date(project.completion_date).toLocaleDateString("en-LK", {
                  month: "short",
                  year: "numeric",
                })
              : "TBA"}
          </span>
          <span className="flex gap-1">
            <Users className="size-4 text-gold" />
            {project.available_units ?? "—"} available
          </span>
        </div>
        <Button asChild variant="goldOutline" className="w-full">
          <Link to="/new-projects/$slug" params={{ slug: project.slug }}>
            View Project
          </Link>
        </Button>
      </div>
    </motion.article>
  );
}
