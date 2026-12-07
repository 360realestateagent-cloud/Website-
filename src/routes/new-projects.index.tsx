import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer, FloatingActions } from "@/components/site/Footer";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PROJECT_PAGE_SIZE, type ProjectFilters, useProjects } from "@/lib/projects";

export const Route = createFileRoute("/new-projects/")({ component: NewProjectsPage });
const projectTypes = ["Apartment", "Villa", "Townhouse", "Land", "Commercial", "Mixed Development"];
const statuses = ["Upcoming", "Launching Soon", "Under Construction", "Completed"];
function NewProjectsPage() {
  const [draft, setDraft] = useState<ProjectFilters>({ sort: "newest", page: 1 });
  const [filters, setFilters] = useState<ProjectFilters>(draft);
  const [advanced, setAdvanced] = useState(false);
  const query = useProjects(filters);
  const pages = Math.max(1, Math.ceil((query.data?.count || 0) / PROJECT_PAGE_SIZE));
  const input = (key: keyof ProjectFilters, placeholder: string, type = "text") => (
    <Input
      type={type}
      placeholder={placeholder}
      value={draft[key] || ""}
      onChange={(e) => setDraft((v) => ({ ...v, [key]: e.target.value }))}
    />
  );
  return (
    <div className="min-h-dvh bg-background">
      <Navbar />
      <main className="pt-20">
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-gradient-dark px-4 py-16 text-center text-charcoal-foreground sm:py-24"
        >
          <p className="text-xs font-bold uppercase tracking-[.3em] text-gold">New Developments</p>
          <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-bold sm:text-5xl">
            Discover New Property Projects in Sri Lanka
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-charcoal-foreground/65">
            Explore upcoming developments, luxury apartments, villas and investment opportunities.
          </p>
        </motion.section>
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setFilters({ ...draft, page: 1 });
            }}
            className="rounded-3xl border border-gold/25 bg-card p-5 shadow-luxe"
          >
            <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_auto]">
              <div className="relative">
                <Search className="absolute left-3 top-3 size-4 text-gold" />
                <Input
                  className="pl-10"
                  placeholder="Project name or location"
                  value={draft.search || ""}
                  onChange={(e) => setDraft((v) => ({ ...v, search: e.target.value }))}
                />
              </div>
              {input("developer", "Developer")}
              {input("district", "District")}
              <Button className="bg-gradient-gold text-charcoal">Search</Button>
            </div>
            <button
              type="button"
              onClick={() => setAdvanced((v) => !v)}
              className="mt-4 flex items-center gap-2 text-sm text-gold"
            >
              <SlidersHorizontal className="size-4" />
              Advanced Filters
            </button>
            {advanced && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                <select
                  className="h-10 rounded-md border bg-background px-3 text-sm"
                  value={draft.projectType || ""}
                  onChange={(e) => setDraft((v) => ({ ...v, projectType: e.target.value }))}
                >
                  <option value="">Project type</option>
                  {projectTypes.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
                <select
                  className="h-10 rounded-md border bg-background px-3 text-sm"
                  value={draft.status || ""}
                  onChange={(e) => setDraft((v) => ({ ...v, status: e.target.value }))}
                >
                  <option value="">Project status</option>
                  {statuses.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
                {input("city", "City")}
                {input("minPrice", "Minimum price", "number")}
                {input("maxPrice", "Maximum price", "number")}
                {input("completion", "Completion before", "date")}
              </motion.div>
            )}
          </form>
          <div className="my-8 flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">{query.data?.count || 0} projects found</p>
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={draft.sort}
              onChange={(e) => {
                const sort = e.target.value;
                setDraft((v) => ({ ...v, sort }));
                setFilters((v) => ({ ...v, sort, page: 1 }));
              }}
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price Low to High</option>
              <option value="price-desc">Price High to Low</option>
              <option value="completion">Completion Date</option>
            </select>
          </div>
          {query.isLoading ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-[3/4] animate-pulse rounded-3xl bg-muted" />
              ))}
            </div>
          ) : query.isError ? (
            <div className="rounded-3xl border border-destructive/30 p-12 text-center">
              Projects could not be loaded.
            </div>
          ) : !query.data?.projects.length ? (
            <div className="rounded-3xl border border-dashed border-gold/30 p-16 text-center">
              <h2 className="text-xl font-semibold">No projects found</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Try changing your search filters.
              </p>
            </div>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {query.data.projects.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          )}
          {pages > 1 && (
            <div className="mt-10 flex justify-center gap-4">
              <Button
                variant="outline"
                disabled={(filters.page || 1) <= 1}
                onClick={() => setFilters((v) => ({ ...v, page: (v.page || 1) - 1 }))}
              >
                Previous
              </Button>
              <span className="self-center text-sm">
                Page {filters.page || 1} of {pages}
              </span>
              <Button
                variant="outline"
                disabled={(filters.page || 1) >= pages}
                onClick={() => setFilters((v) => ({ ...v, page: (v.page || 1) + 1 }))}
              >
                Next
              </Button>
            </div>
          )}
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
