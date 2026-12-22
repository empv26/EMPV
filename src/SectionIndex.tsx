import { ArrowLeft, Languages } from "lucide-react";
import * as motion from "motion/react-m";
import SiteFooter from "./SiteFooter";
import ContactPrompt from "./ContactPrompt";
import ProjectGlassCard from "./ProjectGlassCard";
import { labFaqs, labs, selected, type Lang, type Project } from "./homeContent";
import { siteHref, type SectionKind } from "./seo";
import type { SiteLang } from "./detailContent";

type SectionIndexProps = {
  section: SectionKind;
  initialLang: SiteLang;
};

function ProjectIndexRow({ project, href, lang }: { project: Project; href: string; lang: Lang }) {
  return <ProjectGlassCard project={project} href={href} lang={lang} kind="project" headingLevel={2} />;
}

function LabIndexRow({ project, href, lang }: { project: Project; href: string; lang: Lang }) {
  return <ProjectGlassCard project={project} href={href} lang={lang} kind="lab" headingLevel={2} />;
}

export default function SectionIndex({ section, initialLang }: SectionIndexProps) {
  const lang = initialLang as Lang;
  const isProjects = section === "projects";
  const alternateLang: SiteLang = lang === "it" ? "en" : "it";
  const title = isProjects
    ? (lang === "it" ? "Progetti costruiti sui processi reali." : "Projects built around real operating processes.")
    : (lang === "it" ? "AI Lab: ipotesi trasformate in sistemi verificabili." : "AI Lab: turning hypotheses into verifiable systems.");
  const intro = isProjects
    ? (lang === "it"
      ? "Una raccolta dei sistemi realizzati da EMPV partendo da flussi di lavoro, strumenti, ruoli e vincoli già presenti nelle organizzazioni."
      : "A collection of systems built by EMPV around existing workflows, tools, roles and operating constraints.")
    : (lang === "it"
      ? "Linee di ricerca e prototipi sviluppati per capire quali idee AI reggono tecnicamente, operativamente e come prodotto."
      : "Research directions and prototypes used to test which AI ideas hold up technically, operationally and as products.");
  const items = isProjects ? selected[lang] : labs[lang];

  return (
    <div className="detail-shell section-index-shell">
      <header className="topbar detail-topbar">
        <a className="wordmark" href={siteHref({ kind: "home", lang })} aria-label="EMPV home">EMPV</a>
        <a className="detail-nav-back" href={siteHref({ kind: "home", lang })}>
          <ArrowLeft size={15} strokeWidth={1.5} />
          {lang === "it" ? "Torna alla home" : "Back home"}
        </a>
        <a
          className="lang-switch"
          href={siteHref({ kind: "sectionIndex", lang: alternateLang, section })}
          hrefLang={alternateLang}
        >
          <Languages size={15} strokeWidth={1.6} />
          {alternateLang.toUpperCase()}
        </a>
      </header>

      <main>
        <section className="notes-index-hero">
          <motion.div
            className="notes-index-hero-inner"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eyebrow">EMPV / {isProjects ? (lang === "it" ? "PROGETTI" : "PROJECTS") : "AI LAB"}</div>
            <h1>{title}</h1>
            <p>{intro}</p>
          </motion.div>
        </section>

        <section className={isProjects ? "work section-pad" : "labs section-pad"}>
          <div className={isProjects ? "project-list empv-card-grid" : "lab-list empv-card-grid"}>
            {items.map((item) =>
              isProjects ? (
                <ProjectIndexRow
                  key={item.slug}
                  project={item}
                  lang={lang}
                  href={siteHref({ kind: "detail", lang, detailKind: "project", slug: item.slug })}
                />
              ) : (
                <LabIndexRow
                  key={item.slug}
                  project={item}
                  lang={lang}
                  href={siteHref({ kind: "detail", lang, detailKind: "lab", slug: item.slug })}
                />
              ),
            )}
          </div>
        </section>
        {!isProjects && (
          <section className="faq section-pad" id="lab-faq">
            <div className="faq-layout">
              <div className="faq-intro">
                <div className="eyebrow">EMPV / AI LAB</div>
                <h2>{lang === "it" ? "Ricerca e collaborazioni." : "Research and collaborations."}</h2>
              </div>
              <div className="faq-list">
                {labFaqs[lang].map((item, index) => (
                  <details className="faq-item" key={item.question}>
                    <summary>
                      <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
                      <span className="faq-question">{item.question}</span>
                      <span className="faq-toggle" aria-hidden="true">+</span>
                    </summary>
                    <div className="faq-answer"><p>{item.answer}</p></div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}
        {isProjects && <ContactPrompt lang={lang} placement="projects_index" />}
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
