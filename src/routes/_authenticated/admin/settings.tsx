import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useSiteSettings, defaultSettings, SETTINGS_KEY, type SiteSettings } from "@/lib/settings";

export const Route = createFileRoute("/_authenticated/admin/settings")({
  component: SettingsPage,
  head: () => ({ meta: [{ title: "Settings | 360 Admin" }, { name: "robots", content: "noindex" }] }),
});

type TextKey = Exclude<keyof SiteSettings, "phones" | "whatsapp_enabled">;

const textFields: { name: TextKey; label: string; full?: boolean; area?: boolean }[] = [
  { name: "site_name", label: "Website name" },
  { name: "email", label: "Contact email" },
  { name: "address", label: "Address", full: true },
  { name: "whatsapp_number", label: "WhatsApp number (with country code)" },
  { name: "whatsapp_message", label: "WhatsApp default message", full: true },
  { name: "facebook_url", label: "Facebook URL" },
  { name: "instagram_url", label: "Instagram URL" },
  { name: "tiktok_url", label: "TikTok URL" },
  { name: "youtube_url", label: "YouTube URL" },
  { name: "google_maps_url", label: "Google Maps embed URL", full: true },
  { name: "footer_description", label: "Footer description", full: true, area: true },
  { name: "copyright_text", label: "Copyright text", full: true },
];

function SettingsPage() {
  const { settings, isLoading } = useSiteSettings();
  const qc = useQueryClient();
  const [form, setForm] = useState<SiteSettings>(defaultSettings);
  const [phones, setPhones] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setForm(settings);
      setPhones(settings.phones.join(", "));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const value = {
        ...form,
        phones: phones
          .split(",")
          .map((p) => p.trim())
          .filter(Boolean),
      };
      const { error } = await supabase
        .from("site_settings")
        .upsert({ key: SETTINGS_KEY, value }, { onConflict: "key" });
      if (error) throw error;
      await qc.invalidateQueries({ queryKey: ["site-settings"] });
      toast.success("Website settings saved — the public site updates instantly.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save settings");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Website settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Contact details, social links and the floating WhatsApp button. These values drive the public
          website — nothing is hardcoded.
        </p>
      </div>

      <form
        onSubmit={save}
        className="grid gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:grid-cols-2"
      >
        {textFields.map((f) => (
          <div key={f.name} className={f.full ? "space-y-2 sm:col-span-2" : "space-y-2"}>
            <Label htmlFor={f.name}>{f.label}</Label>
            {f.area ? (
              <Textarea
                id={f.name}
                rows={3}
                maxLength={1000}
                value={form[f.name] ?? ""}
                onChange={(e) => setForm((v) => ({ ...v, [f.name]: e.target.value }))}
              />
            ) : (
              <Input
                id={f.name}
                maxLength={500}
                value={form[f.name] ?? ""}
                onChange={(e) => setForm((v) => ({ ...v, [f.name]: e.target.value }))}
              />
            )}
          </div>
        ))}

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="phones">Phone numbers (comma separated)</Label>
          <Input id="phones" value={phones} onChange={(e) => setPhones(e.target.value)} maxLength={300} />
        </div>

        <div className="flex items-center gap-3 sm:col-span-2">
          <Switch
            id="whatsapp_enabled"
            checked={form.whatsapp_enabled}
            onCheckedChange={(v) => setForm((s) => ({ ...s, whatsapp_enabled: v }))}
          />
          <Label htmlFor="whatsapp_enabled">Show floating WhatsApp button on the website</Label>
        </div>

        <div className="sm:col-span-2">
          <Button type="submit" disabled={saving} className="bg-gradient-gold text-charcoal">
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save settings
          </Button>
        </div>
      </form>
    </div>
  );
}
