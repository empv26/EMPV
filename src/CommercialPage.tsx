import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Languages } from "lucide-react";
import { useReducedMotion } from "motion/react";
import * as motion from "motion/react-m";
import type { SiteLang } from "./detailContent";
import { commercialCopy, type CommercialRelatedLink, type CommercialSlug } from "./commercialContent";
import { siteHref, type SiteRoute } from "./seo";
import SiteFooter from "./SiteFooter";

function resolveRelatedHref(lang: SiteLang, link: CommercialRelatedLink): string {
  if (link.kind === "processPage") return siteHref({ kind: "processPage", lang });
  if (link.kind === "aiConsultingPage") return siteHref({ kind: "aiConsultingPage", lang });
  if (link.kind === "aiActPage") return siteHref({ kind: "aiActPage", lang });
  if (link.kind === "commercial" && link.slug) {
    return siteHref({ kind: "commercial", lang, slug: link.slug as CommercialSlug });
  }
  if (link.kind === "detail" && link.detailKind && link.slug) {
    return siteHref({ kind: "detail", lang, detailKind: link.detailKind, slug: link.slug });
  }
  if (link.kind === "note" && link.noteId) {
    return siteHref({ kind: "note", lang, noteId: link.noteId } as SiteRoute);
  }
  return siteHref({ kind: "servicesPage", lang });
}

export default function CommercialPage({ lang, slug }: { lang: SiteLang; slug: CommercialSlug }) {
  const c = commercialCopy[lang][slug];
  const reduced = useReducedMotion();
  const other: SiteLang = lang === "it" ? "en" : "it";
  const home = siteHref({ kind: "home", lang });
  const process = siteHref({ kind: "processPage", lang });
  const email =
    "mailto:hello@empv.it?subject=" +
    encodeURIComponent(lang === "it" ? "EMPV — Richiesta consulenza" : "EMPV — Consultation request");

  useEffect(() => {
    document.documentElement.lang = lang;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [lang, slug]);

  return (
    <div className="detail-shell services-page">
      <header className="topbar detail-topbar">
        <a className="wordmark" href={home} aria-label="EMPV home">
          EMPV
        </a>
        <a className="detail-nav-back" href={siteHref({ kind: "servicesPage", lang })}>
          <ArrowLeft size={15} />
          {lang === "it" ? "Cosa facciamo" : "What we do"}
        </a>
        <a
          className="lang-switch"
          href={siteHref({ kind: "commercial", lang: other, slug })}
          hrefLang={other}
        >
          <Languages size={15} />
          {other.toUpperCase()}
        </a>
      </header>
      <main>
        <section className="notes-index-hero">
          <motion.div
            className="notes-index-hero-inner"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="eyebrow">
              EMPV / {slug === "software" ? "SOFTWARE" : slug === "training" ? "AI TRAINING" : "LOCAL AI"}
            </div>
            <h1>{c.title}</h1>
            <p>{c.intro}</p>
          </motion.div>
        </section>

        <section className="detail-blocks section-pad">
          {c.sections.map((section, i) => (
            <article className="detail-block" key={section.title}>
              <div className="eyebrow">{String(i + 1).padStart(2, "0")}</div>
              <div className="detail-block-main">
                <h2>{section.title}</h2>
                <p>{section.text}</p>
                {section.bullets && section.bullets.length > 0 && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </section>

        <section className="faq section-pad" id="commercial-faq" aria-labelledby="commercial-faq-title">
          <div className="faq-layout">
            <div className="faq-intro">
              <div className="eyebrow">EMPV / FAQ</div>
              <h2 id="commercial-faq-title">{c.faqTitle}</h2>
              <p>{c.faqIntro}</p>
            </div>
            <div className="faq-list">
              {c.faqs.map((item, index) => (
                <details className="faq-item" key={item.question}>
                  <summary>
                    <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="faq-question">{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="process-related section-pad">
          <div className="process-related-list">
            <a className="process-related-item" href={process}>
              <span>
                <strong>{c.related}</strong>
              </span>
              <ArrowUpRight size={20} />
            </a>
            <a className="process-related-item" href={siteHref({ kind: "aiConsultingPage", lang })}>
              <span>
                <strong>{lang === "it" ? "Consulenza AI per aziende" : "AI consulting for businesses"}</strong>
              </span>
              <ArrowUpRight size={20} />
            </a>
            {c.relatedLinks.map((item) => (
              <a className="process-related-item" href={resolveRelatedHref(lang, item)} key={item.label}>
                <span>
                  <strong>{item.label}</strong>
                </span>
                <ArrowUpRight size={20} />
              </a>
            ))}
          </div>
        </section>

        <section className="process-contact section-pad">
          <div className="process-contact-main">
            <h2>{c.cta}</h2>
            <div className="process-contact-actions">
              <a href={email} data-contact-placement="commercial_page">
                {lang === "it" ? "Scrivici" : "Email us"}
                <ArrowUpRight size={17} />
              </a>
              <a href="https://wa.me/393792438705" data-contact-placement="commercial_page">
                WhatsApp
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
