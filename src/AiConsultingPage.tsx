import { useEffect, useRef } from "react";
import { ArrowLeft, Languages } from "lucide-react";
import type { SiteLang } from "./detailContent";
import { aiConsultingContent } from "./aiConsultingContent";
import { siteHref } from "./seo";
import SiteFooter from "./SiteFooter";
import QuickContactForm from "./QuickContactForm";
import { consultationMarkup } from "./consultationMarkup";
import { bindConsultation } from "./consultationInteractions";
import "./consultation.css";

export default function AiConsultingPage({ lang }: { lang: SiteLang }) {
  const c = aiConsultingContent[lang];
  const otherLang = lang === "it" ? "en" : "it";
  const servicesHref = siteHref({ kind: "servicesPage", lang }) + "#empv-discovery";
  const mainRef = useRef<HTMLElement>(null);
  const basePath = siteHref({ kind: "home", lang }).replace(/\/(it|en)\/$/, "");
  useEffect(() => {
    if (mainRef.current) return bindConsultation(mainRef.current, "ai", lang);
  }, [lang]);
  useEffect(() => {
    document.documentElement.lang = lang;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [lang]);

  return (
    <div className="detail-shell services-page">
      <header className="topbar detail-topbar">
        <a className="wordmark" href={siteHref({ kind: "home", lang })} aria-label="EMPV home">
          EMPV
        </a>
        <a className="detail-nav-back" href={servicesHref}>
          <ArrowLeft size={15} strokeWidth={1.5} />
          {c.back}
        </a>
        <a
          className="lang-switch"
          href={siteHref({ kind: "aiConsultingPage", lang: otherLang })}
          hrefLang={otherLang}
          aria-label={lang === "it" ? "View in English" : "Leggi in italiano"}
        >
          <Languages size={15} strokeWidth={1.6} /> {otherLang.toUpperCase()}
        </a>
      </header>
      <main
        ref={mainRef}
        className="empv-consultation"
        dangerouslySetInnerHTML={{ __html: consultationMarkup("ai", lang, basePath, c.faq) }}
      />
      <QuickContactForm
        lang={lang}
        id="ai-contact-form"
        placement="ai_consulting"
        serviceName={lang === "it" ? "Consulenza AI aziendale" : "AI consulting"}
      />
      <SiteFooter lang={lang} />
    </div>
  );
}
