import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  Building2,
  MessageSquare,
  Inbox,
  Star,
  Users,
  Newspaper,
  Eye,
  CheckCircle2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "Admin Dashboard | 360 Real Estate" }, { name: "robots", content: "noindex" }] }),
});

/* eslint-disable @typescript-eslint/no-explicit-any */
const db = () => supabase as any;

function useStats() {
  return useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const count = async (table: string, filters: Record<string, unknown> = {}) => {
        let q = db().from(table).select("id", { count: "exact", head: true });
        for (const [k, v] of Object.entries(filters)) q = q.eq(k, v);
        const { count: c } = await q;
        return c ?? 0;
      };
      const { data: props } = await db()
        .from("properties")
        .select("status, listing_type, views, created_at");
      const rows = (props ?? []) as any[];
      return {
        properties: rows.length,
        approved: rows.filter((r) => r.status === "approved").length,
        pending: rows.filter((r) => r.status === "pending").length,
        views: rows.reduce((s, r) => s + (r.views ?? 0), 0),
        forSale: rows.filter((r) => r.listing_type === "sale").length,
        forRent: rows.filter((r) => r.listing_type === "rent").length,
        inquiries: await count("inquiries"),
        newInquiries: await count("inquiries", { status: "new" }),
        messages: await count("contact_messages"),
        unread: await count("contact_messages", { is_read: false }),
        reviews: await count("reviews"),
        agents: await count("agents"),
        posts: await count("blog_posts"),
        rows,
      };
    },
  });
}

const GOLD = "oklch(0.771 0.121 88.2)";
const DARK = "oklch(0.28 0 0)";

function Dashboard() {
  const { data } = useStats();

  const cards = [
    { label: "Total properties", value: data?.properties ?? 0, icon: Building2 },
    { label: "Approved listings", value: data?.approved ?? 0, icon: CheckCircle2 },
    { label: "Total views", value: data?.views ?? 0, icon: Eye },
    { label: "Inquiries", value: data?.inquiries ?? 0, sub: `${data?.newInquiries ?? 0} new`, icon: MessageSquare },
    { label: "Messages", value: data?.messages ?? 0, sub: `${data?.unread ?? 0} unread`, icon: Inbox },
    { label: "Reviews", value: data?.reviews ?? 0, icon: Star },
    { label: "Agents", value: data?.agents ?? 0, icon: Users },
    { label: "Blog posts", value: data?.posts ?? 0, icon: Newspaper },
  ];

  const monthly = buildMonthly((data?.rows as any[]) ?? []);
  const pie = [
    { name: "For sale", value: data?.forSale ?? 0 },
    { name: "For rent", value: data?.forRent ?? 0 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          A live overview of your listings, leads and content.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-luxe"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{c.label}</p>
                <p className="mt-2 text-3xl font-bold text-foreground">{c.value}</p>
                {c.sub && <p className="mt-1 text-xs text-gold">{c.sub}</p>}
              </div>
              <div className="rounded-xl bg-gradient-gold p-2">
                <c.icon className="h-4 w-4 text-charcoal" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-2">
          <h2 className="mb-6 text-sm font-semibold text-foreground">
            Listings added (last 6 months)
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip cursor={{ opacity: 0.08 }} />
                <Bar dataKey="count" fill={GOLD} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="mb-6 text-sm font-semibold text-foreground">Sale vs rent</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pie} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={3}>
                  {pie.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? GOLD : DARK} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex justify-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gold" /> For sale
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-charcoal" /> For rent
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function buildMonthly(rows: any[]) {
  const out: { month: string; count: number }[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleString("en", { month: "short" });
    const count = rows.filter((r) => {
      const c = new Date(r.created_at as string);
      return c.getFullYear() === d.getFullYear() && c.getMonth() === d.getMonth();
    }).length;
    out.push({ month: label, count });
  }
  return out;
}
