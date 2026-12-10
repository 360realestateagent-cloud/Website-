import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Bell, ChevronDown, Heart, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { useSiteSettings, waLink, telLink } from "@/lib/settings";
import { cn } from "@/lib/utils";

function linkHref(link: string) {
  if (link === "Home") return "/";
  if (link === "Blog") return "/blog";
  if (link === "New Projects") return "/new-projects";
  return "#";
}

function propertyHref(link: string) {
  return `/properties/${link === "Buy" ? "buy" : link === "Rent" ? "rent" : "commercial"}`;
}

const propertyLinks = ["Buy", "Rent", "Commercial"];
const primaryLinks = ["Home", "New Projects", "Luxury", "Agents", "Blog", "About", "Contact"];

export function Navbar() {
  const { settings } = useSiteSettings();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [propertiesOpen, setPropertiesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-charcoal/95 backdrop-blur-xl shadow-luxe"
          : "bg-charcoal/40 backdrop-blur-sm",
      )}
    >
      <nav className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:py-4">
        <a href="/" className="flex min-w-0 items-center gap-3">
          <Logo
            alt="360 Real Estate Agents Sri Lanka logo"
            className="h-8 w-auto max-w-[min(72vw,180px)] shrink-0 sm:h-9 lg:h-11"
          />
        </a>

        <div className="hidden items-center gap-6 xl:flex">
          <ul className="flex items-center gap-5">
            {primaryLinks.slice(0, 1).map((link) => (
              <li key={link}>
                <a
                  href={linkHref(link)}
                  className="gold-underline text-[13px] font-medium tracking-wide text-charcoal-foreground/85 transition-colors hover:text-gold"
                >
                  {link}
                </a>
              </li>
            ))}
            <li
              className="relative"
              onMouseEnter={() => setPropertiesOpen(true)}
              onMouseLeave={() => setPropertiesOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={propertiesOpen}
                onClick={() => setPropertiesOpen((value) => !value)}
                onFocus={() => setPropertiesOpen(true)}
                className="gold-underline flex items-center gap-1 text-[13px] font-medium tracking-wide text-charcoal-foreground/85 transition-colors hover:text-gold focus-visible:text-gold focus-visible:outline-none"
              >
                Properties
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform duration-300",
                    propertiesOpen && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence>
                {propertiesOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 top-full w-60 -translate-x-1/2 pt-4"
                  >
                    <div className="overflow-hidden rounded-2xl border border-gold/25 bg-charcoal/98 p-2 shadow-luxe backdrop-blur-xl">
                      {propertyLinks.map((link) => (
                        <a
                          key={link}
                          role="menuitem"
                          href={propertyHref(link)}
                          onClick={() => setPropertiesOpen(false)}
                          className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm text-charcoal-foreground/80 transition-all duration-300 hover:bg-gold/10 hover:text-gold focus-visible:bg-gold/10 focus-visible:text-gold focus-visible:outline-none"
                        >
                          {link} Properties
                          <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-5" />
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
            {primaryLinks.slice(1).map((link) => (
              <li key={link}>
                <a
                  href={linkHref(link)}
                  className="gold-underline text-[13px] font-medium tracking-wide text-charcoal-foreground/85 transition-colors hover:text-gold"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1 border-l border-gold/25 pl-4">
            <Link
              to="/favorites"
              aria-label="Favorites"
              className="rounded-full p-2 text-gold transition-colors hover:bg-gold/10"
            >
              <Heart className="size-[18px]" />
            </Link>
            <button
              aria-label="Notifications"
              className="rounded-full p-2 text-gold transition-colors hover:bg-gold/10"
            >
              <Bell className="size-[18px]" />
            </button>
            <a
              href={telLink(settings.phones[0] ?? "")}
              aria-label="Call us"
              className="rounded-full p-2 text-gold transition-colors hover:bg-gold/10"
            >
              <Phone className="size-[18px]" />
            </a>
            <a
              href={waLink(settings.whatsapp_number, settings.whatsapp_message)}
              aria-label="Chat on WhatsApp"
              className="rounded-full p-2 text-gold transition-colors hover:bg-gold/10"
            >
              <MessageCircle className="size-[18px]" />
            </a>
          </div>
        </div>

        <div className="flex items-center gap-1 justify-self-end xl:hidden">
          <Link to="/favorites" aria-label="Favorites" className="rounded-full p-2 text-gold">
            <Heart className="size-6" />
          </Link>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="rounded-full p-2 text-gold"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-gold/20 bg-charcoal px-4 pb-6 pt-4 xl:hidden"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <Logo className="h-8 w-auto max-w-[calc(100%-3rem)]" />
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="p-1 text-gold"
              >
                <X className="size-5" />
              </button>
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {primaryLinks.slice(0, 1).map((link) => (
                <li key={link}>
                  <a
                    href={linkHref(link)}
                    onClick={() => setOpen(false)}
                    className="text-sm text-charcoal-foreground/85 hover:text-gold"
                  >
                    {link}
                  </a>
                </li>
              ))}
              <li className="col-span-2">
                <button
                  type="button"
                  aria-expanded={propertiesOpen}
                  onClick={() => setPropertiesOpen((value) => !value)}
                  className="flex w-full items-center justify-between rounded-xl border border-gold/20 px-3 py-2.5 text-sm text-charcoal-foreground/85 transition-colors hover:border-gold/40 hover:text-gold"
                >
                  Properties
                  <ChevronDown
                    className={cn(
                      "size-4 transition-transform duration-300",
                      propertiesOpen && "rotate-180",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-out",
                    propertiesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="mt-2 grid gap-1 border-l border-gold/30 pl-3">
                      {propertyLinks.map((link) => (
                        <a
                          key={link}
                          href={propertyHref(link)}
                          onClick={() => setOpen(false)}
                          className="rounded-lg px-3 py-2 text-sm text-charcoal-foreground/75 transition-colors hover:bg-gold/10 hover:text-gold"
                        >
                          {link} Properties
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
              {primaryLinks.slice(1).map((link) => (
                <li key={link}>
                  <a
                    href={linkHref(link)}
                    onClick={() => setOpen(false)}
                    className="text-sm text-charcoal-foreground/85 hover:text-gold"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-3">
              <Button variant="gold" size="sm" className="flex-1 rounded-full" asChild>
                <a href={telLink(settings.phones[0] ?? "")}>
                  <Phone className="size-4" /> Call us
                </a>
              </Button>
              <Button variant="goldOutline" size="sm" className="flex-1 rounded-full" asChild>
                <a href={waLink(settings.whatsapp_number, settings.whatsapp_message)}>
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
