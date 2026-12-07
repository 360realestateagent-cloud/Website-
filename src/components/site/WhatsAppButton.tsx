import { MessageCircle } from "lucide-react";
import { useSiteSettings, waLink } from "@/lib/settings";

export function WhatsAppButton() {
  const { settings } = useSiteSettings();
  if (!settings.whatsapp_enabled || !settings.whatsapp_number) return null;

  return (
    <a
      href={waLink(settings.whatsapp_number, settings.whatsapp_message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group relative grid size-13 place-items-center rounded-full bg-gradient-gold text-primary-foreground shadow-gold transition-transform duration-300 hover:scale-110 sm:size-14"
    >
      <span className="pointer-events-none absolute inset-0 rounded-full bg-gold/40 motion-safe:animate-ping motion-reduce:hidden [animation-duration:2.8s]" />
      <MessageCircle className="relative size-6" />
    </a>
  );
}
