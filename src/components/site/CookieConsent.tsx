import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

export const COOKIE_SETTINGS_EVENT = "360:open-cookie-settings";
export const COOKIE_CONSENT_CHANGED_EVENT = "360:cookie-consent-changed";

const STORAGE_KEY = "360-cookie-consent-v1";
const CONSENT_VERSION = 1;

type OptionalPreferences = {
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
};

export type CookieConsentValue = OptionalPreferences & {
  essential: true;
  timestamp: string;
  consentVersion: number;
};

const optionalDefaults: OptionalPreferences = {
  analytics: false,
  marketing: false,
  preferences: false,
};

function readConsent(): CookieConsentValue | null {
  try {
    const value = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "null",
    ) as Partial<CookieConsentValue> | null;
    if (
      value?.consentVersion !== CONSENT_VERSION ||
      value.essential !== true ||
      typeof value.analytics !== "boolean" ||
      typeof value.marketing !== "boolean" ||
      typeof value.preferences !== "boolean" ||
      typeof value.timestamp !== "string"
    ) {
      return null;
    }

    return value as CookieConsentValue;
  } catch {
    return null;
  }
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
}

export function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [hasConsent, setHasConsent] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [preferences, setPreferences] = useState<OptionalPreferences>(optionalDefaults);

  useEffect(() => {
    const stored = readConsent();
    if (stored) {
      setHasConsent(true);
      setPreferences({
        analytics: stored.analytics,
        marketing: stored.marketing,
        preferences: stored.preferences,
      });
    } else {
      setBannerOpen(true);
    }
    setReady(true);

    const handleOpenSettings = () => {
      const latest = readConsent();
      if (latest) {
        setPreferences({
          analytics: latest.analytics,
          marketing: latest.marketing,
          preferences: latest.preferences,
        });
      }
      setBannerOpen(false);
      setPreferencesOpen(true);
    };

    window.addEventListener(COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, handleOpenSettings);
  }, []);

  const storeConsent = (nextPreferences: OptionalPreferences) => {
    const value: CookieConsentValue = {
      essential: true,
      ...nextPreferences,
      timestamp: new Date().toISOString(),
      consentVersion: CONSENT_VERSION,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      // Consent remains active for this page even when storage is unavailable.
    }

    setPreferences(nextPreferences);
    setHasConsent(true);
    setBannerOpen(false);
    setPreferencesOpen(false);
    window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_CHANGED_EVENT, { detail: value }));
  };

  const acceptAll = () => storeConsent({ analytics: true, marketing: true, preferences: true });
  const rejectOptional = () => storeConsent(optionalDefaults);

  if (!ready) return null;

  return (
    <>
      {bannerOpen && (
        <section
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-5xl rounded-2xl border border-gold/30 bg-charcoal/95 p-4 text-charcoal-foreground shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:inset-x-6 sm:bottom-6 sm:p-5 lg:flex lg:items-center lg:gap-8"
        >
          <p className="text-xs leading-relaxed text-charcoal-foreground/75 sm:text-sm lg:flex-1">
            We use cookies to keep our website working properly and, with your permission, to
            improve your experience and understand website usage.
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-3 lg:mt-0 lg:shrink-0">
            <Button variant="gold" onClick={acceptAll}>
              Accept All
            </Button>
            <Button variant="goldOutline" onClick={rejectOptional}>
              Reject Non-Essential
            </Button>
            <Button
              variant="ghost"
              className="text-charcoal-foreground/80 hover:bg-white/10 hover:text-gold"
              onClick={() => {
                setBannerOpen(false);
                setPreferencesOpen(true);
              }}
            >
              Manage Preferences
            </Button>
          </div>
        </section>
      )}

      <Dialog
        open={preferencesOpen}
        onOpenChange={(open) => {
          setPreferencesOpen(open);
          if (!open && !hasConsent) setBannerOpen(true);
        }}
      >
        <DialogContent className="w-[calc(100%-1.5rem)] max-w-xl rounded-2xl border-gold/30 bg-charcoal p-5 text-charcoal-foreground shadow-[0_28px_90px_rgba(0,0,0,0.65)] sm:p-6">
          <DialogHeader className="pr-7 text-left">
            <DialogTitle className="text-xl text-gold">Cookie Preferences</DialogTitle>
            <DialogDescription className="leading-relaxed text-charcoal-foreground/65">
              Choose which optional cookies you allow. Essential cookies are always active because
              they keep the website secure and functional.
            </DialogDescription>
          </DialogHeader>

          <div className="divide-y divide-gold/15 rounded-xl border border-gold/20">
            <PreferenceRow
              title="Essential Cookies"
              description="Required for security and core website functionality."
              checked
              disabled
              onCheckedChange={() => undefined}
            />
            <PreferenceRow
              title="Analytics Cookies"
              description="Help us understand how visitors use the website."
              checked={preferences.analytics}
              onCheckedChange={(analytics) =>
                setPreferences((current) => ({ ...current, analytics }))
              }
            />
            <PreferenceRow
              title="Marketing Cookies"
              description="Allow relevant marketing and campaign measurement."
              checked={preferences.marketing}
              onCheckedChange={(marketing) =>
                setPreferences((current) => ({ ...current, marketing }))
              }
            />
            <PreferenceRow
              title="Preferences Cookies"
              description="Remember optional choices that personalize your experience."
              checked={preferences.preferences}
              onCheckedChange={(preferenceValue) =>
                setPreferences((current) => ({ ...current, preferences: preferenceValue }))
              }
            />
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            <Button variant="gold" onClick={() => storeConsent(preferences)}>
              Save Preferences
            </Button>
            <Button variant="goldOutline" onClick={acceptAll}>
              Accept All
            </Button>
            <Button
              variant="ghost"
              className="text-charcoal-foreground/80 hover:bg-white/10 hover:text-gold"
              onClick={rejectOptional}
            >
              Reject Non-Essential
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function PreferenceRow({
  title,
  description,
  checked,
  disabled = false,
  onCheckedChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-4 p-3.5 sm:p-4">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-charcoal-foreground">{title}</p>
        <p className="mt-0.5 text-[11px] leading-relaxed text-charcoal-foreground/55 sm:text-xs">
          {description}
        </p>
      </div>
      <Switch
        aria-label={disabled ? `${title}, always enabled` : title}
        checked={checked}
        disabled={disabled}
        onCheckedChange={onCheckedChange}
        className="data-[state=unchecked]:bg-white/20"
      />
    </div>
  );
}
