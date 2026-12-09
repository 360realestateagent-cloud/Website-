import { useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

const title = "Admin Login | 360 Real Estate Agents Sri Lanka";
const description =
  "Secure administrator sign in for the 360 Real Estate Agents Sri Lanka dashboard.";

export const Route = createFileRoute("/admin/login")({
  component: AdminLoginPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [signInError, setSignInError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSignInError("");
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        if (error.code === "email_not_confirmed") {
          setSignInError("This email address still needs to be confirmed by your administrator.");
        } else if (error.code === "invalid_credentials") {
          setSignInError("Email or password is incorrect. Check your details or contact your administrator.");
        } else {
          setSignInError(error.message);
        }
        return;
      }
      if (!data.session) throw new Error("Sign in failed: no session returned");
      await navigate({ to: "/admin/dashboard" });
    } catch (err) {
      setSignInError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setLoading(false);
    }
  }

  async function onReset() {
    if (!email) {
      toast.error("Enter your email first");
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Password reset link sent");
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-gradient-dark px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-gold/25 bg-charcoal/60 p-8 shadow-luxe backdrop-blur-xl">
        <div className="mb-8 text-center">
          <Logo className="mx-auto mb-5 h-14 w-auto max-w-full" />
          <h1 className="text-2xl font-bold text-charcoal-foreground">Admin Portal</h1>
          <p className="mt-2 text-sm text-charcoal-foreground/60">
            Restricted area — authorised staff only
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-charcoal-foreground/80">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              maxLength={255}
              className="border-gold/20 bg-charcoal/40 text-charcoal-foreground"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-charcoal-foreground/80">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="border-gold/20 bg-charcoal/40 text-charcoal-foreground"
            />
          </div>
          {signInError && (
            <p role="alert" className="rounded-lg bg-red-950/60 px-3 py-2 text-sm text-red-200">
              {signInError}
            </p>
          )}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-gold text-charcoal"
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Sign in
          </Button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm">
          <button type="button" onClick={onReset} className="text-gold hover:underline">
            Forgot password?
          </button>
          <Link to="/" className="text-charcoal-foreground/60 hover:text-gold">
            Back to site
          </Link>
        </div>
      </div>
    </div>
  );
}
