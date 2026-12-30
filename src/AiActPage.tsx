import { useEffect, useRef } from "react";
import { ArrowLeft, Languages } from "lucide-react";
import type { SiteLang } from "./detailContent";
import { aiActContent } from "./aiActContent";
import { siteHref } from "./seo";
import SiteFooter from "./SiteFooter";
import QuickContactForm from "./QuickContactForm";
import { consultationMarkup } from "./consultationMarkup";
import { bindConsultation } from "./consultationInteractions";
import "./consultation.css";

export default function AiActPage({ lang }: { lang: SiteLang }) {
  const c = aiActContent[lang];
  const otherLang = lang === "it" ? "en" : "it";
  const servicesHref = siteHref({ kind: "servicesPage", lang }) + "#consulenza-ai-act";
  const mainRef = useRef<HTMLElement>(null);
  const basePath = siteHref({ kind: "home", lang }).replace(/\/(it|en)\/$/, "");
  useEffect(() => {
    if (mainRef.current) return bindConsultation(mainRef.current, "act", lang);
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
          href={siteHref({ kind: "aiActPage", lang: otherLang })}
          hrefLang={otherLang}
          aria-label={lang === "it" ? "View in English" : "Leggi in italiano"}
        >
          <Languages size={15} strokeWidth={1.6} /> {otherLang.toUpperCase()}
        </a>
      </header>
      <main
        ref={mainRef}
        className="empv-consultation"
        dangerouslySetInnerHTML={{ __html: consultationMarkup("act", lang, basePath, c.faq) }}
      />
      <QuickContactForm
        lang={lang}
        id="act-contact-form"
        placement="ai_act"
        serviceName={lang === "it" ? "Consulenza e assessment AI Act" : "AI Act consulting and assessment"}
        title={
          lang === "it"
            ? "Richiedi una call tecnica gratuita sull'AI Act."
            : "Request a free technical AI Act call."
        }
        intro={
          lang === "it"
            ? "Indica gli strumenti AI già usati in azienda o le aree emerse dall'autovalutazione. Definiamo insieme un perimetro di assessment concreto, lavorando a fianco del tuo avvocato o DPO."
            : "Share the AI tools used in your organisation or the areas flagged by the self-assessment. We outline a practical assessment scope alongside your legal counsel or DPO."
        }
      />
      <SiteFooter lang={lang} />
    </div>
  );
}
