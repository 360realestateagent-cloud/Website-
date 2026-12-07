import { createFileRoute, Outlet, Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useIsAdmin } from "@/lib/admin";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/Logo";
import {
  LayoutDashboard,
  Building2,
  Tags,
  MapPin,
  Users,
  UserCog,
  Newspaper,
  MessageSquare,
  Inbox,
  Star,
  Image,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeft,
  Loader2,
  ShieldAlert,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminLayout,
});

const nav = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/properties", label: "Properties", icon: Building2 },
  { to: "/admin/new-projects", label: "New Projects", icon: Building2 },
  { to: "/admin/categories", label: "Categories", icon: Tags },
  { to: "/admin/locations", label: "Locations", icon: MapPin },
  { to: "/admin/agents", label: "Agents", icon: UserCog },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/blog", label: "Blog", icon: Newspaper },
  { to: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { to: "/admin/messages", label: "Messages", icon: Inbox },
  { to: "/admin/reviews", label: "Reviews", icon: Star },
  { to: "/admin/happy-customers", label: "Trusted By Our Clients", icon: Image },
  { to: "/admin/settings", label: "Settings", icon: Settings },
] as const;

function AdminLayout() {
  const { data: isAdmin, isLoading } = useIsAdmin();
  const [collapsed, setCollapsed] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const qc = useQueryClient();

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/admin/login", replace: true });
  }

  if (isLoading) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-gradient-dark px-6">
        <Logo className="animate-logo-reveal h-14 w-auto max-w-[min(80vw,260px)]" />
        <Loader2 className="h-5 w-5 animate-spin text-gold" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background px-4 text-center">
        <ShieldAlert className="h-10 w-10 text-destructive" />
        <h1 className="text-xl font-semibold text-foreground">Admin access required</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          Your account is signed in but does not have administrator permissions for this dashboard.
        </p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={signOut}>
            Sign out
          </Button>
          <Button asChild className="bg-gradient-gold text-charcoal">
            <Link to="/">Back to site</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh w-full bg-muted/40">
      <aside
        className={`sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-gold/15 bg-gradient-dark p-3 transition-all duration-300 md:flex ${
          collapsed ? "w-[76px]" : "w-64"
        }`}
      >
        <div className="mb-6 flex min-h-14 items-center gap-3 px-1 py-3">
          {!collapsed && (
            <div className="min-w-0">
              <Logo className="h-10 w-auto max-w-[210px]" />
              <p className="truncate text-sm font-semibold text-charcoal-foreground">Admin Panel</p>
            </div>
          )}
          {collapsed && <Logo className="h-8 w-full object-contain" />}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto">
          {nav.map((item) => {
            const active =
              "exact" in item && item.exact ? pathname === item.to : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? "bg-gradient-gold font-medium text-charcoal"
                    : "text-charcoal-foreground/70 hover:bg-charcoal-foreground/10 hover:text-charcoal-foreground"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="mt-3 space-y-1 border-t border-gold/15 pt-3">
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-charcoal-foreground/70 hover:bg-charcoal-foreground/10"
          >
            {collapsed ? (
              <PanelLeft className="h-4 w-4" />
            ) : (
              <>
                <PanelLeftClose className="h-4 w-4" /> Collapse
              </>
            )}
          </button>
          <button
            onClick={signOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-charcoal-foreground/70 hover:bg-destructive/20 hover:text-charcoal-foreground"
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && "Sign out"}
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border bg-background/85 px-4 py-3 backdrop-blur-xl md:px-8">
          <Logo className="h-8 w-auto max-w-[120px] shrink-0 md:hidden" />
          <div className="flex min-w-0 items-center gap-2 overflow-x-auto md:hidden">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-lg px-2 py-1 text-xs whitespace-nowrap text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <p className="hidden text-sm text-muted-foreground md:block">
            Manage every part of your website — no coding needed.
          </p>
          <Button asChild variant="outline" size="sm">
            <Link to="/">View website</Link>
          </Button>
        </header>
        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
