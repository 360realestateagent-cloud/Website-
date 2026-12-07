import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";

const MINIMUM_VISIBLE_MS = 350;
const MAXIMUM_WAIT_MS = 4000;
const FADE_DURATION_MS = 350;

export function InitialLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const startedAt = performance.now();
    const previousOverflow = document.body.style.overflow;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let readyFrame: number | undefined;
    let finished = false;

    document.body.style.overflow = "hidden";

    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(fallbackTimer);
      if (readyFrame !== undefined) cancelAnimationFrame(readyFrame);

      const remaining = Math.max(0, MINIMUM_VISIBLE_MS - (performance.now() - startedAt));
      fadeTimer = setTimeout(() => {
        setLeaving(true);
        fadeTimer = setTimeout(() => {
          document.body.style.overflow = previousOverflow;
          setVisible(false);
        }, FADE_DURATION_MS);
      }, remaining);
    };

    const fallbackTimer = setTimeout(finish, MAXIMUM_WAIT_MS);
    readyFrame = requestAnimationFrame(() => {
      readyFrame = requestAnimationFrame(finish);
    });

    return () => {
      clearTimeout(fallbackTimer);
      clearTimeout(fadeTimer);
      if (readyFrame !== undefined) cancelAnimationFrame(readyFrame);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`initial-loader ${leaving ? "initial-loader--leaving" : ""}`}
    >
      <div className="initial-loader__content">
        <Logo alt="" className="initial-loader__logo" />
        <div className="initial-loader__track">
          <span className="initial-loader__progress" />
        </div>
      </div>
    </div>
  );
}
