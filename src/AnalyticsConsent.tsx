import { useEffect, useState } from "react";
import type { SiteLang } from "./detailContent";
import { siteHref } from "./seo";
import {
  clearAnalyticsConsentChoice,
  disableAnalytics,
  enableAnalytics,
  readAnalyticsConsent,
  writeAnalyticsConsent,
  type AnalyticsConsent,
} from "./analytics";
import "./cookie-consent.css";

const OPEN_SETTINGS_EVENT = "empv:open-cookie-settings";

function readInitialState(): { choice: AnalyticsConsent | null; open: boolean } {
  const params = new URLSearchParams(window.location.search);
  const forceReset = params.get("consent") === "reset";

  if (forceReset) {
    clearAnalyticsConsentChoice();
    disableAnalytics();

    params.delete("consent");
    const cleanUrl =
      window.location.pathname +
      (params.toString() ? `?${params.toString()}` : "") +
      window.location.hash;
    window.history.replaceState({}, "", cleanUrl);

    return { choice: null, open: true };
  }

  const choice = readAnalyticsConsent();
  return { choice, open: choice === null };
}

export default function AnalyticsConsent({ lang }: { lang: SiteLang }) {
  const [initial] = useState(readInitialState);
  const [choice, setChoice] = useState<AnalyticsConsent | null>(initial.choice);
  const [open, setOpen] = useState(initial.open);
  const isIt = lang === "it";

  useEffect(() => {
    if (choice === "granted") enableAnalytics();
    else disableAnalytics();
  }, [choice]);

  useEffect(() => {
    const openSettings = () => setOpen(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
  }, []);

  const choose = (next: AnalyticsConsent) => {
    writeAnalyticsConsent(next);
    setChoice(next);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <aside
      className="empv-cookie-consent"
      role="dialog"
      aria-label={isIt ? "Preferenze analytics" : "Analytics preferences"}
      aria-describedby="analytics-description"
    >
      <p id="analytics-description">
        {isIt
          ? "Google Analytics 4 misura le visite solo se accetti."
          : "Google Analytics 4 measures visits only if you accept."}{" "}
        <span>
          {isIt ? "Puoi cambiare scelta in ogni momento." : "You can change your choice at any time."}{" "}
        </span>
        <a href={siteHref({ kind: "legal", lang, slug: "cookies" })}>
          {isIt ? "Informativa cookie" : "Cookie policy"}
        </a>
      </p>

      <div className="empv-cookie-consent-actions">
        <button type="button" onClick={() => choose("denied")}>
          {isIt ? "Rifiuta" : "Reject"}
        </button>
        <button
          className="is-primary"
          type="button"
          onClick={() => choose("granted")}
        >
          {isIt ? "Accetta analytics" : "Accept analytics"}
        </button>
      </div>
    </aside>
  );
}
