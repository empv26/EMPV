import {
  Suspense,
  lazy,
  useEffect,
  useMemo,
  useState,
  type ComponentType,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ArrowDownRight, ArrowUpRight, Languages, SlidersHorizontal } from "lucide-react";
import * as motion from "motion/react-m";
import {
  AnimatePresence,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import AnalyticsConsent from "./AnalyticsConsent";
import ContactPrompt from "./ContactPrompt";
import TechnologyNetwork from "./TechnologyNetwork";
import BackgroundEffect, {
  BACKGROUND_OPTIONS,
  DEFAULT_TUNING,
  GALAXY_PALETTES,
  type BackgroundName,
  type BackgroundTuning,
  type GalaxyPalette,
} from "./backgrounds/BackgroundEffect";
import ProjectGlassCard from "./ProjectGlassCard";
import SiteFooter from "./SiteFooter";
import { SeoHead, parseCurrentRoute, siteAssetHref, siteHref, type SiteRoute } from "./seo";
import type { SiteLang } from "./detailContent";
import { copy, faqs, type Lang } from "./homeContent";
import { services, type ServiceCard } from "./servicesContent";

const loadBackgroundLab = () => import("./BackgroundLab");
const loadBusinessCard = () => import("./BusinessCard");
const loadProjectDetail = () => import("./ProjectDetail");
const loadProcessPage = () => import("./processPage");
const loadServicesPage = () => import("./ServicesPage");
const loadAiActPage = () => import("./AiActPage");
const loadAiConsultingPage = () => import("./AiConsultingPage");
const loadCommercialPage = () => import("./CommercialPage");
const loadLegalPage = () => import("./LegalPage");
const loadResearchNotes = () => import("./ResearchNotes");
const loadSectionIndex = () => import("./SectionIndex");

const BackgroundLab = lazy(loadBackgroundLab);
const BusinessCard = lazy(loadBusinessCard);
const ProjectDetail = lazy(loadProjectDetail);
const ProcessPage = lazy(loadProcessPage);
const ServicesPage = lazy(loadServicesPage);
const AiActPage = lazy(loadAiActPage);
const AiConsultingPage = lazy(loadAiConsultingPage);
const CommercialPage = lazy(loadCommercialPage);
const LegalPage = lazy(loadLegalPage);
const ResearchNotes = lazy(loadResearchNotes);
const SectionIndex = lazy(loadSectionIndex);

// Synchronously resolved component cache populated by preloadCurrentRouteChunk()
// so createRoot().render(<App />) commits immediately without a blank Suspense flash.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const resolvedChunks = new Map<string, ComponentType<any>>();

function cacheChunk<T extends { default: ComponentType<any> }>(key: string, loader: () => Promise<T>): Promise<T> {
  return loader().then((mod) => {
    resolvedChunks.set(key, mod.default);
    return mod;
  });
}

export function preloadCurrentRouteChunk(): Promise<unknown> {
  const normalizedPath = window.location.pathname.replace(/\/$/, "");
  const backgroundLabEnabled = import.meta.env.VITE_ENABLE_BACKGROUND_LAB === "true";
  if (backgroundLabEnabled && normalizedPath.endsWith("/background-lab")) {
    return cacheChunk("backgroundLab", loadBackgroundLab);
  }
  const route = parseCurrentRoute();
  switch (route.kind) {
    case "businessCard":
      return cacheChunk("businessCard", loadBusinessCard);
    case "legal":
      return cacheChunk("legal", loadLegalPage);
    case "detail":
      return cacheChunk("detail", loadProjectDetail);
    case "processPage":
      return cacheChunk("processPage", loadProcessPage);
    case "commercial":
      return cacheChunk("commercial", loadCommercialPage);
    case "aiConsultingPage":
      return cacheChunk("aiConsultingPage", loadAiConsultingPage);
    case "aiActPage":
      return cacheChunk("aiActPage", loadAiActPage);
    case "servicesPage":
      return cacheChunk("servicesPage", loadServicesPage);
    case "sectionIndex":
      return cacheChunk("sectionIndex", loadSectionIndex);
    case "notesIndex":
    case "note":
      return cacheChunk("researchNotes", loadResearchNotes);
    default:
      return Promise.resolve();
  }
}

function ServiceRow({ service, href, lang }: { service: ServiceCard; href: string; lang: Lang }) {
  return <ProjectGlassCard project={service} href={href} lang={lang} kind="service" />;
}

function PersonProfile({
  name,
  role,
  text,
  variant,
  photoSrc,
  profileHref,
  lang,
}: {
  name: string;
  role: string;
  text: string;
  variant: "a" | "b";
  photoSrc: string;
  profileHref: string;
  lang: Lang;
}) {
  const reduceMotion = useReducedMotion();

  function handleCardPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    const surface = event.currentTarget;
    const bounds = surface.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));

    // Deliberately restrained tilt; CSS disables it for touch and reduced motion.
    surface.style.setProperty("--team-tilt-x", `${((0.5 - y) * 7).toFixed(2)}deg`);
    surface.style.setProperty("--team-tilt-y", `${((x - 0.5) * 7).toFixed(2)}deg`);
    surface.style.setProperty("--team-glow-x", `${(x * 100).toFixed(1)}%`);
    surface.style.setProperty("--team-glow-y", `${(y * 100).toFixed(1)}%`);
    surface.style.setProperty("--team-portrait-x", `${((x - 0.5) * 3).toFixed(2)}px`);
    surface.style.setProperty("--team-portrait-y", `${((y - 0.5) * 3).toFixed(2)}px`);
  }

  function handleCardPointerLeave(event: ReactPointerEvent<HTMLDivElement>) {
    const surface = event.currentTarget;
    surface.style.setProperty("--team-tilt-x", "0deg");
    surface.style.setProperty("--team-tilt-y", "0deg");
    surface.style.setProperty("--team-glow-x", "50%");
    surface.style.setProperty("--team-glow-y", "55%");
    surface.style.setProperty("--team-portrait-x", "0px");
    surface.style.setProperty("--team-portrait-y", "0px");
  }

  return (
    <motion.article
      className={`person team-person person--${variant}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="team-card-surface"
        onPointerMove={handleCardPointerMove}
        onPointerLeave={handleCardPointerLeave}
        onPointerCancel={handleCardPointerLeave}
      >
        <div className="team-card-content">
          <div className="team-portrait">
            <img src={photoSrc} alt={`${name} — ${role}, EMPV`} loading="lazy" decoding="async" />
          </div>
          <h3 className="team-name">{name}</h3>
          <p className="team-role">{role}</p>
          <p className="team-description">{text}</p>
        </div>
        <a className="team-profile-action" href={profileHref}>
          <span>{lang === "it" ? "Profilo e contatti" : "Profile and contact"}</span>
          <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

const FINAL_SITE_BACKGROUND: BackgroundName = "scanner";
const FINAL_SITE_PALETTE: GalaxyPalette = "blue";
const FINAL_SITE_TUNING: BackgroundTuning = {
  intensity: 1,
  speed: 0.5,
  depth: 1,
  pointer: true,
};
const VISUAL_STORAGE_KEY = "empv-visual-preferences";

type StoredVisualPreferences = {
  background?: BackgroundName;
  palette?: GalaxyPalette;
  tuning?: Partial<BackgroundTuning>;
};

const GALAXY_PALETTE_NAMES = [
  "mist",
  "zinc",
  "mauve",
  "olive",
  "taupe",
  "amber",
  "blue",
  "indigo",
] as const;

function readStoredVisualPreferences(): StoredVisualPreferences {
  try {
    const raw = window.localStorage.getItem(VISUAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredVisualPreferences;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function isBackgroundName(value: unknown): value is BackgroundName {
  return typeof value === "string" && BACKGROUND_OPTIONS.some((item) => item.id === value);
}

function isGalaxyPalette(value: unknown): value is GalaxyPalette {
  return (
    typeof value === "string" &&
    GALAXY_PALETTE_NAMES.includes(value as GalaxyPalette)
  );
}

function readHomepageBackground(): BackgroundName {
  const value = new URLSearchParams(window.location.search).get("bg");
  if (isBackgroundName(value)) return value;

  const stored = readStoredVisualPreferences().background;
  return isBackgroundName(stored) ? stored : FINAL_SITE_BACKGROUND;
}

function readGalaxyPalette(): GalaxyPalette {
  const params = new URLSearchParams(window.location.search);
  const value = params.get("palette");
  const aliases: Record<string, GalaxyPalette> = {
    steel: "mist",
    sage: "olive",
  };

  if (value && value in aliases) return aliases[value];
  if (isGalaxyPalette(value)) return value;

  const stored = readStoredVisualPreferences().palette;
  return isGalaxyPalette(stored) ? stored : FINAL_SITE_PALETTE;
}

function readBackgroundTuning(): BackgroundTuning {
  const stored = readStoredVisualPreferences().tuning;
  const clamp = (value: unknown, fallback: number) =>
    typeof value === "number" && Number.isFinite(value)
      ? Math.max(0, Math.min(1, value))
      : fallback;

  return {
    intensity: clamp(stored?.intensity, FINAL_SITE_TUNING.intensity),
    speed: clamp(stored?.speed, FINAL_SITE_TUNING.speed),
    depth: clamp(stored?.depth, FINAL_SITE_TUNING.depth),
    pointer:
      typeof stored?.pointer === "boolean"
        ? stored.pointer
        : FINAL_SITE_TUNING.pointer,
  };
}

function persistVisualPreferences(
  background: BackgroundName,
  palette: GalaxyPalette,
  tuning: BackgroundTuning,
) {
  try {
    window.localStorage.setItem(
      VISUAL_STORAGE_KEY,
      JSON.stringify({ background, palette, tuning }),
    );
  } catch {
    // The customizer still works when storage is unavailable.
  }
}

function VisualStudio({
  open,
  onToggle,
  background,
  onBackgroundChange,
  palette,
  onPaletteChange,
  tuning,
  onTuningChange,
  onReset,
}: {
  open: boolean;
  onToggle: () => void;
  background: BackgroundName;
  onBackgroundChange: (background: BackgroundName) => void;
  palette: GalaxyPalette;
  onPaletteChange: (palette: GalaxyPalette) => void;
  tuning: BackgroundTuning;
  onTuningChange: (tuning: BackgroundTuning) => void;
  onReset: () => void;
}) {
  const setNumber = (
    key: keyof Omit<BackgroundTuning, "pointer">,
    value: number,
  ) => onTuningChange({ ...tuning, [key]: value });

  return (
    <>
      <button
        className={`visual-studio-toggle ${open ? "is-open" : ""}`}
        type="button"
        aria-expanded={open}
        aria-controls={open ? "visual-studio-panel" : undefined}
        onClick={onToggle}
      >
        <span className="visual-studio-toggle-dot" aria-hidden="true" />
        {open ? "Close" : "Customize"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.aside
            id="visual-studio-panel"
            aria-label="Customize"
            lang="en"
            className="visual-studio-panel"
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="visual-studio-head">
              <div>
                <span>Shape this site</span>
                <strong>Customize</strong>
                <p>Change the graphic, color and movement. The system adapts to your choices.</p>
              </div>
              <button type="button" onClick={onToggle} aria-label="Close customizer">
                ×
              </button>
            </div>

            <section className="visual-studio-section">
              <div className="visual-studio-label">
                <span>01</span>
                <strong>Graphic</strong>
              </div>
              <div className="visual-background-list">
                {BACKGROUND_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={item.id === background ? "is-active" : ""}
                    onClick={() => onBackgroundChange(item.id)}
                    aria-pressed={item.id === background}
                  >
                    <span>{item.label}</span>
                    <small>{item.source}</small>
                  </button>
                ))}
              </div>
            </section>

            <section className="visual-studio-section">
              <div className="visual-studio-label">
                <span>02</span>
                <strong>Palette</strong>
              </div>
              <div className="visual-palette-grid">
                {(Object.keys(GALAXY_PALETTES) as GalaxyPalette[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={item === palette ? "is-active" : ""}
                    onClick={() => onPaletteChange(item)}
                    aria-pressed={item === palette}
                  >
                    <i className={`palette-dot palette-dot-${item}`} aria-hidden="true" />
                    <span>{GALAXY_PALETTES[item].label}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="visual-studio-section">
              <div className="visual-studio-label">
                <span>03</span>
                <strong>Motion</strong>
              </div>
              <div className="visual-motion-controls">
                {([
                  ["intensity", "Presence"],
                  ["speed", "Motion"],
                  ["depth", "Depth"],
                ] as const).map(([key, label]) => (
                  <label key={key}>
                    <span>
                      {label}
                      <b>{Math.round(tuning[key] * 100)}</b>
                    </span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={Math.round(tuning[key] * 100)}
                      onChange={(event) => setNumber(key, Number(event.target.value) / 100)}
                    />
                  </label>
                ))}

                <button
                  className={`visual-pointer-toggle ${tuning.pointer ? "is-active" : ""}`}
                  type="button"
                  aria-pressed={tuning.pointer}
                  onClick={() => onTuningChange({ ...tuning, pointer: !tuning.pointer })}
                >
                  <span>Follow cursor</span>
                  <strong>{tuning.pointer ? "ON" : "OFF"}</strong>
                </button>

                <button
                  className="visual-reset"
                  type="button"
                  onClick={onReset}
                >
                  Reset to EMPV
                </button>
              </div>
            </section>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

function PortfolioApp({
  activeBackground,
  onBackgroundChange,
  backgroundTuning,
  onBackgroundTuningChange,
  galaxyPalette,
  onGalaxyPaletteChange,
  onResetVisuals,
  initialLang,
}: {
  activeBackground: BackgroundName;
  onBackgroundChange: (background: BackgroundName) => void;
  backgroundTuning: BackgroundTuning;
  onBackgroundTuningChange: (tuning: BackgroundTuning) => void;
  galaxyPalette: GalaxyPalette;
  onGalaxyPaletteChange: (palette: GalaxyPalette) => void;
  onResetVisuals: () => void;
  initialLang: SiteLang;
}) {
  const [lang] = useState<Lang>(initialLang);
  const [menuOpen, setMenuOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [atTop, setAtTop] = useState(() => window.scrollY < 24);
  const [activeSection, setActiveSection] = useState("");
  const reduceMotion = useReducedMotion();
  const c = copy[lang];
  const serviceList = useMemo(() => services[lang], [lang]);
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    if ((y < 24) !== atTop) setAtTop(y < 24);
  });

  function toggleStudio() {
    setMenuOpen(false);
    setStudioOpen((open) => !open);
  }

  useEffect(() => {
    if (!menuOpen && !studioOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const selector = menuOpen ? ".mobile-menu-toggle" : ".visual-studio-toggle, .studio-shortcut";
      const trigger = Array.from(document.querySelectorAll<HTMLButtonElement>(selector))
        .find((button) => button.offsetWidth > 0);
      setMenuOpen(false);
      setStudioOpen(false);
      trigger?.focus({ preventScroll: true });
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, studioOpen]);

  const heroY = useTransform(scrollYProgress, [0, 0.22], [0, reduceMotion ? 0 : -90]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0.35]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const sections = ["people", "services", "faq"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.08, 0.2] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleLang = () => {
    const next = lang === "it" ? "en" : "it";
    window.location.href = siteHref({ kind: "home", lang: next });
  };

  return (
    <div className="site-shell" data-at-top={atTop}>
      <header className="topbar topbar-home">
        <div className="topbar-brand">
          <a className="wordmark wordmark-pill" href="#top" aria-label="EMPV home">
            EMPV
          </a>
          <button
            type="button"
            className="studio-shortcut"
            aria-label="Customize"
            title="Customize"
            aria-expanded={studioOpen}
            aria-controls={studioOpen ? "visual-studio-panel" : undefined}
            onClick={toggleStudio}
          >
            <SlidersHorizontal size={17} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        <nav className="desktop-nav" aria-label={lang === "it" ? "Navigazione principale" : "Primary navigation"}>
          <a className={activeSection === "people" ? "is-active" : ""} href="#people">
            <span>{c.nav.people}</span>
          </a>
          <a className={activeSection === "services" ? "is-active" : ""} href="#services">
            <span>{c.nav.services}</span>
          </a>
          <a
            className={activeSection === "work" ? "is-active" : ""}
            href={siteHref({ kind: "sectionIndex", lang, section: "projects" })}
          >
            <span>{c.nav.work}</span>
          </a>
          <a
            className={activeSection === "labs" ? "is-active" : ""}
            href={siteHref({ kind: "sectionIndex", lang, section: "lab" })}
          >
            <span>{c.nav.labs}</span>
          </a>
          <a className={activeSection === "faq" ? "is-active" : ""} href="#faq">
            <span>{c.nav.faq}</span>
          </a>
          <a href={siteHref({ kind: "notesIndex", lang })}>
            <span>{c.nav.notes}</span>
          </a>
        </nav>

        <div className="topbar-actions">
          <nav className="empv-mode-switch" aria-label={lang === "it" ? "Modalità sito" : "Site mode"}>
            <a href={siteHref({kind:"home",lang})} aria-current="page">Human</a>
            <a href={siteAssetHref("agent/" + lang + "/")}>Agent</a>
          </nav>
          <button className="lang-switch desktop-lang" type="button" onClick={toggleLang} aria-label={lang === "it" ? "English" : "Italiano"}>
            <Languages size={15} strokeWidth={1.6} />
            {c.language}
          </button>
          <button
            className={`mobile-menu-toggle ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label={lang === "it" ? (menuOpen ? "Chiudi menu" : "Apri menu") : (menuOpen ? "Close menu" : "Open menu")}
            aria-expanded={menuOpen}
            onClick={() => {
              setStudioOpen(false);
              setMenuOpen((open) => !open);
            }}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav-panel"
            aria-label={lang === "it" ? "Navigazione mobile" : "Mobile navigation"}
            initial={{ opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {[
              ["00", "people", c.nav.people, "#people"],
              ["01", "services", c.nav.services, "#services"],
              ["02", "work", c.nav.work, siteHref({ kind: "sectionIndex", lang, section: "projects" })],
              ["03", "labs", c.nav.labs, siteHref({ kind: "sectionIndex", lang, section: "lab" })],
              ["04", "faq", c.nav.faq, "#faq"],
            ].map(([index, id, label, href]) => (
              <a
                key={id}
                className={activeSection === id ? "is-active" : ""}
                href={href}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-nav-index">{index}</span>
                <strong>{label}</strong>
                <ArrowUpRight size={20} strokeWidth={1.35} />
              </a>
            ))}
            <a
              href={siteHref({ kind: "notesIndex", lang })}
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-nav-index">05</span>
              <strong>{c.nav.notes}</strong>
              <ArrowUpRight size={20} strokeWidth={1.35} />
            </a>
            <button
              className="mobile-nav-language"
              type="button"
              onClick={() => {
                toggleLang();
                setMenuOpen(false);
              }}
            >
              <Languages size={17} strokeWidth={1.5} />
              <span>{lang === "it" ? "English" : "Italiano"}</span>
              <span>{c.language}</span>
            </button>
          </motion.nav>
        )}
      </AnimatePresence>

      <VisualStudio
        open={studioOpen}
        onToggle={toggleStudio}
        background={activeBackground}
        onBackgroundChange={onBackgroundChange}
        palette={galaxyPalette}
        onPaletteChange={onGalaxyPaletteChange}
        tuning={backgroundTuning}
        onTuningChange={onBackgroundTuningChange}
        onReset={onResetVisuals}
      />

      <main>
        <section className="hero" id="top">
          {activeBackground !== "none" && (
            <BackgroundEffect
              name={activeBackground}
              tuning={backgroundTuning}
              className="hero-background-effect"
              galaxyPalette={galaxyPalette}
            />
          )}

          <motion.div className="hero-inner" style={{ y: heroY, opacity: heroOpacity }}>
            <div className="eyebrow" aria-hidden="true">&nbsp;</div>
            <h1>
              <span>{c.heroTitleA}</span>
              <span className="outline">{c.heroTitleB}</span>
            </h1>
            <div className="hero-bottom">
              <div className="hero-narrative">
                <p className="hero-narrative-lead">{c.heroBody[0]}</p>
                <p>{c.heroBody[1]}</p>
                <a
                  className="hero-contact-link"
                  href={`mailto:hello@empv.it?subject=${encodeURIComponent(lang === "it" ? "EMPV — Parliamo di un processo aziendale" : "EMPV — Let's discuss a business process")}`}
                  data-contact-placement="hero"
                >
                  <span>{lang === "it" ? "Parliamo del tuo processo" : "Let's talk about your process"}</span>
                  <ArrowUpRight size={18} strokeWidth={1.4} aria-hidden="true" />
                </a>
              </div>
              <a href={siteHref({ kind: "sectionIndex", lang, section: "projects" })} className="scroll-cue">
                {c.scroll}
                <ArrowDownRight size={20} strokeWidth={1.3} />
              </a>
            </div>
          </motion.div>

        </section>

        <section className="people section-pad" id="people">
          <div className="section-head people-head">
            <div>
              <div className="eyebrow">{c.peopleLabel}</div>
              <h2>{c.peopleTitle}</h2>
            </div>
          </div>

          <div className="people-grid">
            <PersonProfile
              name="Enrico Peruffo"
              lang={lang}
              role={c.enricoRole}
              text={c.enricoText}
              variant="a"
              photoSrc={siteAssetHref("team/enrico-peruffo.webp")}
              profileHref={siteHref({ kind: "businessCard", lang, person: "enrico" })}
            />
            <PersonProfile
              name="Michele Valleri"
              lang={lang}
              role={c.micheleRole}
              text={c.micheleText}
              variant="b"
              photoSrc={siteAssetHref("team/michele-valleri.avif")}
              profileHref={siteHref({ kind: "businessCard", lang, person: "michele" })}
            />
          </div>
        </section>

        <section className="labs section-pad" id="services">
          <div className="section-head labs-head">
            <div>
              <div className="eyebrow">{c.servicesLabel}</div>
              <h2>{c.servicesTitle}</h2>
            </div>
            <p>{c.servicesIntro}</p>
          </div>

          <div className="lab-list empv-card-grid">
            {serviceList.map((service) => (
              <ServiceRow
                key={service.slug}
                service={service}
                lang={lang}
                href={service.slug === "software-su-misura" ? siteHref({kind:"commercial",lang,slug:"software"}) : service.slug === "ai-locale-privata" ? siteHref({kind:"commercial",lang,slug:"local-ai"}) : service.slug === "automazioni-integrazioni" ? siteHref({kind:"processPage",lang}) : service.slug === "empv-discovery" ? siteHref({ kind: "aiConsultingPage", lang }) : service.slug === "consulenza-ai-act" ? siteHref({ kind: "aiActPage", lang }) : siteHref({ kind: "servicesPage", lang }) + "#" + service.slug}
              />
            ))}
          </div>
        </section>

        <ContactPrompt lang={lang} placement="home_projects" />

        <TechnologyNetwork lang={lang} />

        <section className="faq section-pad" id="faq">
          <div className="faq-layout">
            <div className="faq-intro">
              <div className="eyebrow">{c.faqLabel}</div>
              <h2>{c.faqTitle}</h2>
              <p>{c.faqIntro}</p>
            </div>

            <div className="faq-list">
              {faqs[lang].map((item, index) => (
                <details className="faq-item" key={item.question}>
                  <summary>
                    <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="faq-question">{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-answer">
                    <p>{item.answer}{item.link && <> <a href={siteHref(item.link.route) + (item.link.fragment ? "#" + item.link.fragment : "")}>{item.link.label}</a></>}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}

function App() {
  const normalizedPath = window.location.pathname.replace(/\/$/, "");
  const backgroundLabEnabled = import.meta.env.VITE_ENABLE_BACKGROUND_LAB === "true";
  const isBackgroundLab =
    backgroundLabEnabled && normalizedPath.endsWith("/background-lab");
  const route = parseCurrentRoute();
  const initialLang: SiteLang = route.lang;
  const [activeBackground, setActiveBackground] =
    useState<BackgroundName>(readHomepageBackground);
  const [backgroundTuning, setBackgroundTuning] =
    useState<BackgroundTuning>(readBackgroundTuning);
  const [galaxyPalette, setGalaxyPalette] =
    useState<GalaxyPalette>(readGalaxyPalette);
  const visualTheme = activeBackground === "none" ? "default" : "galaxy";

  function updateBackground(next: BackgroundName) {
    setActiveBackground(next);
    persistVisualPreferences(next, galaxyPalette, backgroundTuning);

    const url = new URL(window.location.href);
    if (next === "none") url.searchParams.delete("bg");
    else url.searchParams.set("bg", next);
    url.searchParams.set("palette", galaxyPalette);
    window.history.replaceState({}, "", url);
  }

  function updateGalaxyPalette(next: GalaxyPalette) {
    setGalaxyPalette(next);
    persistVisualPreferences(activeBackground, next, backgroundTuning);

    const url = new URL(window.location.href);
    if (activeBackground === "none") url.searchParams.delete("bg");
    else url.searchParams.set("bg", activeBackground);
    url.searchParams.set("palette", next);
    window.history.replaceState({}, "", url);
  }

  function updateBackgroundTuning(next: BackgroundTuning) {
    setBackgroundTuning(next);
    persistVisualPreferences(activeBackground, galaxyPalette, next);
  }

  function resetVisuals() {
    setActiveBackground(FINAL_SITE_BACKGROUND);
    setGalaxyPalette(FINAL_SITE_PALETTE);
    setBackgroundTuning(FINAL_SITE_TUNING);
    persistVisualPreferences(
      FINAL_SITE_BACKGROUND,
      FINAL_SITE_PALETTE,
      FINAL_SITE_TUNING,
    );

    const url = new URL(window.location.href);
    url.searchParams.delete("bg");
    url.searchParams.delete("palette");
    window.history.replaceState({}, "", url);
  }

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.visualTheme = visualTheme;
    root.dataset.galaxyPalette = galaxyPalette;

  }, [visualTheme, galaxyPalette]);

  let page;
  if (isBackgroundLab) {
    const Comp = resolvedChunks.get("backgroundLab") ?? BackgroundLab;
    page = <Comp />;
  } else if (route.kind === "businessCard") {
    const Comp = resolvedChunks.get("businessCard") ?? BusinessCard;
    page = <Comp person={route.person} />;
  } else if (route.kind === "legal") {
    const Comp = resolvedChunks.get("legal") ?? LegalPage;
    page = <Comp slug={route.slug} initialLang={initialLang} />;
  } else if (route.kind === "detail") {
    const Comp = resolvedChunks.get("detail") ?? ProjectDetail;
    page = <Comp slug={route.slug} initialLang={initialLang} />;
  } else if (route.kind === "processPage") {
    const Comp = resolvedChunks.get("processPage") ?? ProcessPage;
    page = <Comp lang={route.lang} />;
  } else if (route.kind === "commercial") {
    const Comp = resolvedChunks.get("commercial") ?? CommercialPage;
    page = <Comp lang={route.lang} slug={route.slug} />;
  } else if (route.kind === "aiConsultingPage") {
    const Comp = resolvedChunks.get("aiConsultingPage") ?? AiConsultingPage;
    page = <Comp lang={route.lang} />;
  } else if (route.kind === "aiActPage") {
    const Comp = resolvedChunks.get("aiActPage") ?? AiActPage;
    page = <Comp lang={route.lang} />;
  } else if (route.kind === "servicesPage") {
    const Comp = resolvedChunks.get("servicesPage") ?? ServicesPage;
    page = <Comp lang={route.lang} />;
  } else if (route.kind === "sectionIndex") {
    const Comp = resolvedChunks.get("sectionIndex") ?? SectionIndex;
    page = <Comp section={route.section} initialLang={initialLang} />;
  } else if (route.kind === "notesIndex") {
    const Comp = resolvedChunks.get("researchNotes") ?? ResearchNotes;
    page = <Comp initialLang={initialLang} page={route.page} />;
  } else if (route.kind === "note") {
    const Comp = resolvedChunks.get("researchNotes") ?? ResearchNotes;
    page = <Comp initialLang={initialLang} noteId={route.noteId} />;
  } else {
    page = (
      <PortfolioApp
        activeBackground={activeBackground}
        onBackgroundChange={updateBackground}
        backgroundTuning={backgroundTuning}
        onBackgroundTuningChange={updateBackgroundTuning}
        galaxyPalette={galaxyPalette}
        onGalaxyPaletteChange={updateGalaxyPalette}
        onResetVisuals={resetVisuals}
        initialLang={initialLang}
      />
    );
  }

  return (
    <>
      {!isBackgroundLab && <SeoHead route={route as SiteRoute} />}
      <Suspense fallback={null}>{page}</Suspense>
      {!isBackgroundLab && <AnalyticsConsent lang={initialLang} />}
    </>
  );
}

export default App;
