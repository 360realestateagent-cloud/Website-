import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Search, MapPin, BedDouble, Bath, Home, Banknote, ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero-villa.jpg";
import { Button } from "@/components/ui/button";
import { districts, propertyTypes } from "@/data/site";

const tabs = ["Buy", "Rent", "Commercial"] as const;

const stats = [
  { value: 10, suffix: "+", label: "Years of Experience" },
  { value: 1000, suffix: "+", label: "Properties Listed" },
  { value: 850, suffix: "+", label: "Successful Deals" },
  { value: 25, suffix: "+", label: "Expert Agents" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion) {
      setN(value);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - start) / 1600, 1);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefersReducedMotion, value]);

  return (
    <span ref={ref} className="text-gradient-gold text-2xl font-bold sm:text-4xl">
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

const fieldClass =
  "h-10 min-w-0 w-full appearance-none rounded-lg border border-border/70 bg-background/85 py-0 pl-3 pr-12 text-xs text-foreground outline-none transition-colors focus:border-gold min-[375px]:text-[13px] lg:h-11 lg:rounded-xl lg:pr-16 lg:text-sm";

const fieldAdornmentClass =
  "pointer-events-none absolute inset-y-0 right-2.5 flex items-center gap-1 text-gold lg:right-4 lg:gap-2";

export function Hero() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Buy");
  const [mobileKeyword, setMobileKeyword] = useState("");
  const [mobileAdvancedOpen, setMobileAdvancedOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const restartVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    void video.play();
  };

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    for (const [key, value] of new FormData(event.currentTarget)) {
      if (typeof value === "string" && value.trim()) params.set(key, value.trim());
    }
    const query = params.toString();
    window.location.assign(`/properties/${tab.toLowerCase()}${query ? `?${query}` : ""}`);
  };

  return (
    <section className="hero-section relative isolate flex min-h-[560px] flex-col justify-center overflow-hidden pb-8 pt-20 md:min-h-[780px] md:pt-28 md:pb-10">
      <video
        ref={videoRef}
        className="hero-video absolute inset-0 z-0 size-full object-cover [filter:brightness(0.64)_saturate(0.9)_contrast(1.05)]"
        style={{ backgroundImage: `url(${heroImg})` }}
        poster={heroImg}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onEnded={restartVideo}
        aria-hidden="true"
      >
        <source src="/assets/hero-video-0825.mp4" type="video/mp4" />
      </video>
      <div className="hero-glass-overlay" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(circle at 28% 42%, rgba(10, 17, 24, 0.04), transparent 38%), linear-gradient(180deg, rgba(3, 8, 15, 0.25) 0%, rgba(3, 8, 15, 0.36) 54%, rgba(3, 8, 15, 0.72) 100%)",
        }}
      />

      <div className="hero-content relative z-10 mx-auto min-w-0 w-full max-w-[1200px] px-4 min-[375px]:px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 15, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center md:hidden"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] min-[375px]:tracking-[0.22em]">
            Sri Lanka&apos;s Premium Property Marketplace
          </p>
          <motion.form
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            onSubmit={submitSearch}
            className="mobile-hero-search mt-5 flex h-14 w-full max-w-[400px] items-center rounded-xl border border-white/30 bg-white/[0.94] px-4 shadow-[0_16px_40px_-18px_rgba(0,0,0,0.8)] transition-all duration-300 focus-within:border-gold focus-within:shadow-[0_16px_40px_-14px_color-mix(in_srgb,var(--gold)_45%,transparent)]"
          >
            <label htmlFor="mobile-hero-search" className="sr-only">
              Search properties
            </label>
            <input
              id="mobile-hero-search"
              type="search"
              name="keyword"
              value={mobileKeyword}
              onChange={(event) => setMobileKeyword(event.target.value)}
              placeholder="Search properties..."
              className="min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              aria-label="Search properties"
              className="ml-3 flex size-11 shrink-0 items-center justify-center rounded-lg text-gold transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:scale-95"
            >
              <Search className="size-5" />
            </button>
          </motion.form>

          <button
            type="button"
            aria-expanded={mobileAdvancedOpen}
            aria-controls="mobile-advanced-search"
            onClick={() => setMobileAdvancedOpen((open) => !open)}
            className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-charcoal-foreground transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Advanced Search
            <ChevronDown
              className={`size-4 transition-transform duration-200 ${mobileAdvancedOpen ? "rotate-180" : ""}`}
            />
          </button>

          {mobileAdvancedOpen && (
            <form
              id="mobile-advanced-search"
              onSubmit={submitSearch}
              className="hero-search-panel mt-2 w-full max-w-[400px] rounded-2xl p-2 text-left shadow-luxe"
            >
              <input type="hidden" name="keyword" value={mobileKeyword} />
              <div className="grid grid-cols-3 gap-1 p-1">
                {tabs.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setTab(t)}
                    aria-pressed={tab === t}
                    className={`min-h-10 rounded-lg px-2 text-xs font-semibold transition-all duration-300 ${
                      tab === t
                        ? "bg-gradient-gold text-primary-foreground shadow-gold"
                        : "text-muted-foreground hover:text-gold"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 p-1 pt-2">
                <label className="relative col-span-2 block min-w-0">
                  <span className="sr-only">District</span>
                  <select name="district" className={fieldClass} defaultValue="">
                    <option value="" disabled>
                      District
                    </option>
                    {districts.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                  <span className={fieldAdornmentClass} aria-hidden="true">
                    <MapPin className="size-3.5" />
                    <ChevronDown className="size-3.5 text-muted-foreground" />
                  </span>
                </label>
                <label className="relative col-span-2 block min-w-0">
                  <span className="sr-only">Property type</span>
                  <select name="propertyType" className={fieldClass} defaultValue="">
                    <option value="" disabled>
                      Property Type
                    </option>
                    {propertyTypes.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                  <span className={fieldAdornmentClass} aria-hidden="true">
                    <Home className="size-3.5" />
                    <ChevronDown className="size-3.5 text-muted-foreground" />
                  </span>
                </label>
                <label className="relative block min-w-0">
                  <span className="sr-only">Bedrooms</span>
                  <select name="bedrooms" className={fieldClass} defaultValue="">
                    <option value="" disabled>
                      Beds
                    </option>
                    {[1, 2, 3, 4, 5].map((b) => (
                      <option key={b} value={b}>
                        {b}+
                      </option>
                    ))}
                  </select>
                  <span className={fieldAdornmentClass} aria-hidden="true">
                    <BedDouble className="size-3.5" />
                    <ChevronDown className="size-3.5 text-muted-foreground" />
                  </span>
                </label>
                <label className="relative block min-w-0">
                  <span className="sr-only">Bathrooms</span>
                  <select name="bathrooms" className={fieldClass} defaultValue="">
                    <option value="" disabled>
                      Baths
                    </option>
                    {[1, 2, 3, 4].map((b) => (
                      <option key={b} value={b}>
                        {b}+
                      </option>
                    ))}
                  </select>
                  <span className={fieldAdornmentClass} aria-hidden="true">
                    <Bath className="size-3.5" />
                    <ChevronDown className="size-3.5 text-muted-foreground" />
                  </span>
                </label>
                <label className="relative col-span-2 block min-w-0">
                  <span className="sr-only">Max price</span>
                  <select name="maxPrice" className={fieldClass} defaultValue="">
                    <option value="" disabled>
                      Max Price
                    </option>
                    <option value="25000000">Rs. 25 Mn</option>
                    <option value="50000000">Rs. 50 Mn</option>
                    <option value="100000000">Rs. 100 Mn</option>
                    <option value="250000000">Rs. 250 Mn</option>
                  </select>
                  <span className={fieldAdornmentClass} aria-hidden="true">
                    <Banknote className="size-3.5" />
                    <ChevronDown className="size-3.5 text-muted-foreground" />
                  </span>
                </label>
                <Button type="submit" variant="gold" className="col-span-2 h-11 rounded-xl text-sm">
                  <Search className="size-4" /> Search Properties
                </Button>
              </div>
            </form>
          )}

          <div className="mt-6 grid w-full grid-cols-2 gap-x-4 gap-y-4 border-t border-white/25 pt-4">
            {stats.map((s) => (
              <div key={s.label} className="text-left">
                <Counter value={s.value} suffix={s.suffix} />
                <p className="mt-1 text-[9px] uppercase leading-tight tracking-[0.1em] text-charcoal-foreground/75">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="hidden md:block">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 max-w-[760px]"
          >
            <span className="hero-eyebrow inline-flex items-center text-[9px] font-semibold uppercase tracking-[0.14em] text-gold drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] min-[375px]:text-[10px] min-[375px]:tracking-[0.18em] sm:text-[11px] sm:tracking-[0.22em]">
              Sri Lanka&apos;s Premium Property Marketplace
            </span>
            <h1 className="mt-3 max-w-[720px] text-[clamp(2.1rem,10vw,5.5rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-charcoal-foreground drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)] sm:mt-6">
              Find Your Next <span className="text-gradient-gold">Luxury Address</span> in Sri Lanka
            </h1>
          </motion.div>

          <motion.form
            onSubmit={submitSearch}
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98, filter: "blur(5px)" }
            }
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{
              duration: 0.7,
              delay: prefersReducedMotion ? 0 : 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="hero-search-panel relative z-20 mt-7 w-full min-w-0 max-w-[1120px] rounded-2xl p-1.5 shadow-luxe sm:mt-10 sm:rounded-[1.25rem] sm:p-2"
          >
            <div className="grid grid-cols-3 gap-1 p-1 sm:flex sm:p-2">
              {tabs.map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setTab(t)}
                  aria-pressed={tab === t}
                  className={`min-h-11 rounded-lg px-2 py-1.5 text-xs font-semibold transition-all duration-300 sm:min-h-10 sm:rounded-full sm:px-5 sm:py-2 sm:text-sm ${
                    tab === t
                      ? "bg-gradient-gold text-primary-foreground shadow-gold"
                      : "text-muted-foreground hover:text-gold"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="grid min-w-0 grid-cols-[repeat(2,minmax(0,1fr))] gap-2 p-1.5 pt-1 sm:gap-3 sm:p-3 md:grid-cols-2 lg:grid-cols-4">
              <label className="relative block min-w-0">
                <span className="sr-only">District</span>
                <select name="district" className={fieldClass} defaultValue="">
                  <option value="" disabled>
                    District
                  </option>
                  {districts.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
                <span className={fieldAdornmentClass} aria-hidden="true">
                  <MapPin className="size-3.5 shrink-0 lg:size-4" />
                  <ChevronDown className="size-3.5 shrink-0 text-muted-foreground lg:size-4" />
                </span>
              </label>
              <label className="relative block min-w-0">
                <span className="sr-only">Property type</span>
                <select name="propertyType" className={fieldClass} defaultValue="">
                  <option value="" disabled>
                    Property Type
                  </option>
                  {propertyTypes.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
                <span className={fieldAdornmentClass} aria-hidden="true">
                  <Home className="size-3.5 shrink-0 lg:size-4" />
                  <ChevronDown className="size-3.5 shrink-0 text-muted-foreground lg:size-4" />
                </span>
              </label>
              <div className="col-span-2 grid min-w-0 grid-cols-[repeat(2,minmax(0,1fr))] gap-2 sm:gap-3 md:col-span-1">
                <label className="relative block min-w-0">
                  <span className="sr-only">Bedrooms</span>
                  <select name="bedrooms" className={fieldClass} defaultValue="">
                    <option value="" disabled>
                      Beds
                    </option>
                    {[1, 2, 3, 4, 5].map((b) => (
                      <option key={b} value={b}>
                        {b}+
                      </option>
                    ))}
                  </select>
                  <span className={fieldAdornmentClass} aria-hidden="true">
                    <BedDouble className="size-3.5 shrink-0 lg:size-4" />
                    <ChevronDown className="size-3.5 shrink-0 text-muted-foreground lg:size-4" />
                  </span>
                </label>
                <label className="relative block min-w-0">
                  <span className="sr-only">Bathrooms</span>
                  <select name="bathrooms" className={fieldClass} defaultValue="">
                    <option value="" disabled>
                      Baths
                    </option>
                    {[1, 2, 3, 4].map((b) => (
                      <option key={b} value={b}>
                        {b}+
                      </option>
                    ))}
                  </select>
                  <span className={fieldAdornmentClass} aria-hidden="true">
                    <Bath className="size-3.5 shrink-0 lg:size-4" />
                    <ChevronDown className="size-3.5 shrink-0 text-muted-foreground lg:size-4" />
                  </span>
                </label>
              </div>
              <div className="col-span-2 grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-2 sm:gap-3 md:col-span-1">
                <label className="relative block min-w-0">
                  <span className="sr-only">Max price</span>
                  <select name="maxPrice" className={fieldClass} defaultValue="">
                    <option value="" disabled>
                      Max Price
                    </option>
                    <option value="25000000">Rs. 25 Mn</option>
                    <option value="50000000">Rs. 50 Mn</option>
                    <option value="100000000">Rs. 100 Mn</option>
                    <option value="250000000">Rs. 250 Mn</option>
                  </select>
                  <span className={fieldAdornmentClass} aria-hidden="true">
                    <Banknote className="size-3.5 shrink-0 lg:size-4" />
                    <ChevronDown className="size-3.5 shrink-0 text-muted-foreground lg:size-4" />
                  </span>
                </label>
                <Button
                  type="submit"
                  variant="gold"
                  className="h-10 rounded-lg px-4 text-xs sm:px-6 sm:text-sm lg:h-11 lg:rounded-xl"
                >
                  <Search className="size-4" /> Search
                </Button>
              </div>
            </div>
          </motion.form>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: prefersReducedMotion ? 0 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="hero-stats mt-7 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-white/25 pt-5 sm:mt-12 sm:grid-cols-4 sm:gap-0 sm:pt-6"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="hero-stat sm:border-l sm:border-white/20 sm:pl-6 first:sm:border-l-0 first:sm:pl-0"
              >
                <Counter value={s.value} suffix={s.suffix} />
                <p className="mt-1 text-[9px] uppercase leading-tight tracking-[0.12em] text-charcoal-foreground/75 sm:text-[10px] sm:tracking-[0.16em]">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
