import { Facebook, Instagram, Mail, MapPin, Phone, Music2, Youtube } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { navLinks, propertyTypes } from "@/data/site";
import { useSiteSettings, telLink } from "@/lib/settings";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { openCookieSettings } from "@/components/site/CookieConsent";

export function Footer() {
  const { settings } = useSiteSettings();
  const socials = [
    { href: settings.facebook_url, label: "Facebook", Icon: Facebook },
    { href: settings.instagram_url, label: "Instagram", Icon: Instagram },
    { href: settings.tiktok_url, label: "TikTok", Icon: Music2 },
    { href: settings.youtube_url, label: "YouTube", Icon: Youtube },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="bg-charcoal text-charcoal-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <Logo
              alt="360 Real Estate Agents Sri Lanka"
              loading="lazy"
              className="h-14 w-auto max-w-full sm:h-16"
            />
            <p className="mt-5 text-sm leading-relaxed text-charcoal-foreground/65">
              {settings.footer_description}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-gold/30 text-gold transition-all duration-300 hover:bg-gradient-gold hover:text-primary-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-gold">Quick Links</h3>
            <ul className="mt-5 grid grid-cols-2 gap-y-2.5 lg:grid-cols-1">
              {navLinks.slice(0, 6).map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-charcoal-foreground/70 transition-colors hover:text-gold"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-gold">
              Property Types
            </h3>
            <ul className="mt-5 space-y-2.5">
              {propertyTypes.map((p) => (
                <li key={p}>
                  <a
                    href="#"
                    className="text-sm text-charcoal-foreground/70 transition-colors hover:text-gold"
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-gold">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm text-charcoal-foreground/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                <span>{settings.address}</span>
              </li>
              {settings.phones.map((p) => (
                <li key={p} className="flex gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
                  <a href={telLink(p)} className="hover:text-gold">
                    {p}
                  </a>
                </li>
              ))}
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
                <a href={`mailto:${settings.email}`} className="break-all hover:text-gold">
                  {settings.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 overflow-hidden rounded-2xl border border-gold/25">
              <iframe
                title={`${settings.site_name} office location`}
                src={settings.google_maps_url}
                loading="lazy"
                className="h-40 w-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid items-center gap-5 border-t border-gold/15 pt-6 text-center sm:grid-cols-[1fr_auto_1fr]">
          <div className="space-y-2 sm:col-start-2">
            <p className="text-xs text-charcoal-foreground/55">
              © {new Date().getFullYear()} {settings.copyright_text}
            </p>
            <p className="text-[0.6875rem] tracking-wide text-charcoal-foreground/40">
              Developed by{" "}
              <a
                href="https://share.google/YRv5hNlpTFog8cZ8A"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gold transition-colors duration-300 hover:text-gold-light"
              >
                NovaNex Software Solutions
              </a>
            </p>
          </div>
          <div className="flex justify-center gap-5 text-xs text-charcoal-foreground/50 sm:col-start-3 sm:justify-self-end">
            <button type="button" onClick={openCookieSettings} className="hover:text-gold">
              Cookie Settings
            </button>
            <a href="#" className="hover:text-gold">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gold">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  const { settings } = useSiteSettings();
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      <a
        href={telLink(settings.phones[0] ?? "")}
        aria-label={`Call ${settings.site_name}`}
        className="grid size-12 place-items-center rounded-full bg-charcoal text-gold shadow-luxe transition-transform duration-300 hover:scale-110"
      >
        <Phone className="size-5" />
      </a>
      <WhatsAppButton />
    </div>
  );
}
