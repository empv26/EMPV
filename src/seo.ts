import { useEffect } from "react";
import { basePath, details, siteOrigin } from "./seo-manifest.json";
import type { SiteLang } from "./detailContent";
import { businessCards, type BusinessPerson } from "./businessCardData";
import { notesPageCount } from "./researchNotesPagination";
import {
  researchNoteCount,
  hasResearchNoteId,
  getResearchNoteSlugById,
  getResearchNoteIdBySlug,
} from "virtual:research-notes-index";

export type LegalSlug = "privacy" | "cookies" | "legal";
export type DetailKind = "project" | "lab";
export type SectionKind = "projects" | "lab";

export type SiteRoute =
  | { kind: "home"; lang: SiteLang }
  | { kind: "businessCard"; lang: SiteLang; person: BusinessPerson }
  | { kind: "detail"; lang: SiteLang; detailKind: DetailKind; slug: string }
  | { kind: "sectionIndex"; lang: SiteLang; section: SectionKind }
  | { kind: "notesIndex"; lang: SiteLang; page?: number }
  | { kind: "processPage"; lang: SiteLang }
  | { kind: "servicesPage"; lang: SiteLang }
  | { kind: "aiActPage"; lang: SiteLang }
  | { kind: "aiConsultingPage"; lang: SiteLang }
  | { kind: "commercial"; lang: SiteLang; slug: "software" | "local-ai" | "training" }
  | { kind: "note"; lang: SiteLang; noteId: string }
  | { kind: "legal"; lang: SiteLang; slug: LegalSlug };

const projectSlugs = new Set(Object.entries(details).filter(([, v]) => v.type === "project").map(([slug]) => slug));
const labSlugs = new Set(Object.entries(details).filter(([, v]) => v.type === "lab").map(([slug]) => slug));

const runtimeSiteOrigin = import.meta.env.VITE_SITE_ORIGIN ?? siteOrigin;
const runtimeBasePath = import.meta.env.VITE_SITE_BASE_PATH ?? basePath;
export const SITE_URL = `${runtimeSiteOrigin}${runtimeBasePath}`;

export function routePath(route: SiteRoute): string {
  if (route.kind === "home") return `/${route.lang}/`;
  if (route.kind === "businessCard") return `/${route.person}/`;
  if (route.kind === "detail") {
    const segment = route.detailKind === "project" ? (route.lang === "it" ? "progetti" : "projects") : "lab";
    return `/${route.lang}/${segment}/${route.slug}/`;
  }
  if (route.kind === "sectionIndex") {
    const segment = route.section === "projects" ? (route.lang === "it" ? "progetti" : "projects") : "lab";
    return `/${route.lang}/${segment}/`;
  }
  if (route.kind === "notesIndex") return `/${route.lang}/research-notes/${(route.page ?? 1) > 1 ? `page/${route.page}/` : ""}`;
  if (route.kind === "processPage") return route.lang === "it" ? "/it/automazione-processi-aziendali/" : "/en/business-process-automation/";
  if (route.kind === "commercial") return route.lang === "it" ? ({software:"/it/sviluppo-software-su-misura/","local-ai":"/it/intelligenza-artificiale-locale-aziende/",training:"/it/formazione-ai-aziendale/"})[route.slug] : ({software:"/en/custom-software-development/","local-ai":"/en/on-premise-ai-business/",training:"/en/ai-training-businesses/"})[route.slug];
  if (route.kind === "aiConsultingPage") return route.lang === "it" ? "/it/consulenza-intelligenza-artificiale/" : "/en/ai-consulting/";
  if (route.kind === "aiActPage") return route.lang === "it" ? "/it/consulenza-ai-act/" : "/en/ai-act-consulting/";
  if (route.kind === "servicesPage") return route.lang === "it" ? "/it/cosa-facciamo/" : "/en/what-we-do/";
  if (route.kind === "note") {
    const slug = getResearchNoteSlugById(route.noteId, route.lang) ?? route.noteId;
    return `/${route.lang}/research-notes/${slug}/`;
  }
  if (route.slug === "privacy") return `/${route.lang}/privacy/`;
  if (route.slug === "cookies") return `/${route.lang}/cookie-storage/`;
  return route.lang === "it" ? "/it/note-legali/" : "/en/legal-notice/";
}

function runtimeBasePrefix(): string {
  const pathname = window.location.pathname;
  const langMatch = pathname.match(/\/(?:it|en)(?:\/|$)/);
  if (langMatch?.index !== undefined) return pathname.slice(0, langMatch.index + 1);
  if (pathname.endsWith("/index.html")) return pathname.slice(0, -"index.html".length);
  if (pathname.endsWith("/")) return pathname;
  return pathname.slice(0, pathname.lastIndexOf("/") + 1);
}

export function siteHref(route: SiteRoute): string {
  const prefix = runtimeBasePrefix().replace(/\/$/, "");
  return `${prefix}${routePath(route)}`.replace(/\/+/g, "/");
}

export function siteAssetHref(path: string): string {
  const prefix = runtimeBasePrefix().replace(/\/$/, "");
  return `${prefix}/${path.replace(/^\/+/, "")}`.replace(/\/+/g, "/");
}

export function canonicalUrl(route: SiteRoute): string {
  return `${SITE_URL}${routePath(route)}`;
}

export function parseCurrentRoute(): SiteRoute {
  const params = new URLSearchParams(window.location.search);
  const queryLang: SiteLang = params.get("lang") === "en" ? "en" : "it";
  const clean = window.location.pathname.replace(/\/index\.html$/, "/").replace(/\/+$/, "");
  if (/(?:^|\/)enrico$/.test(clean)) return { kind: "businessCard", lang: "it", person: "enrico" };
  if (/(?:^|\/)michele$/.test(clean)) return { kind: "businessCard", lang: "it", person: "michele" };
  const langMatch = clean.match(/\/(it|en)(?:\/|$)/);

  if (langMatch?.index !== undefined) {
    const lang = langMatch[1] as SiteLang;
    const local = clean.slice(langMatch.index + langMatch[0].length - 1);
    const parts = local.split("/").filter(Boolean);
    if (!parts.length) return { kind: "home", lang };
    if ((parts[0] === "progetti" || parts[0] === "projects") && !parts[1]) {
      return { kind: "sectionIndex", lang, section: "projects" };
    }
    if (parts[0] === "lab" && !parts[1]) {
      return { kind: "sectionIndex", lang, section: "lab" };
    }
    if ((parts[0] === "progetti" || parts[0] === "projects") && parts[1] && projectSlugs.has(parts[1])) {
      return { kind: "detail", lang, detailKind: "project", slug: parts[1] };
    }
    if (parts[0] === "lab" && parts[1] && labSlugs.has(parts[1])) {
      return { kind: "detail", lang, detailKind: "lab", slug: parts[1] };
    }
    if (parts[0] === "research-notes" && !parts[1]) return { kind: "notesIndex", lang };
    if (parts[0] === "research-notes" && parts[1] === "page" && /^\d+$/.test(parts[2] ?? "") && parts.length === 3) {
      const page = Number(parts[2]);
      if (page >= 1 && page <= notesPageCount(researchNoteCount)) return { kind: "notesIndex", lang, page };
    }
    if (!parts[1]) {
      const slug = (lang === "it" ? {"sviluppo-software-su-misura":"software","intelligenza-artificiale-locale-aziende":"local-ai","formazione-ai-aziendale":"training"} : {"custom-software-development":"software","on-premise-ai-business":"local-ai","ai-training-businesses":"training"}) as Record<string,"software"|"local-ai"|"training">;
      if (Object.hasOwn(slug,parts[0])) return {kind:"commercial",lang,slug:slug[parts[0]]};
    }
    if (!parts[1] && ((lang === "it" && parts[0] === "consulenza-intelligenza-artificiale") || (lang === "en" && parts[0] === "ai-consulting"))) return { kind: "aiConsultingPage", lang };
    if (!parts[1] && ((lang === "it" && parts[0] === "consulenza-ai-act") || (lang === "en" && parts[0] === "ai-act-consulting"))) return { kind: "aiActPage", lang };
    if ((lang === "it" && parts[0] === "cosa-facciamo") || (lang === "en" && parts[0] === "what-we-do")) {
      if (!parts[1]) return { kind: "servicesPage", lang };
    }
    if ((lang === "it" && parts[0] === "automazione-processi-aziendali") || (lang === "en" && parts[0] === "business-process-automation")) {
      if (!parts[1]) return { kind: "processPage", lang };
    }
    if (parts[0] === "research-notes" && parts[1]) {
      const noteId = getResearchNoteIdBySlug(lang, parts[1]);
      if (noteId) return { kind: "note", lang, noteId };
    }
    if (parts[0] === "privacy") return { kind: "legal", lang, slug: "privacy" };
    if (parts[0] === "cookie-storage") return { kind: "legal", lang, slug: "cookies" };
    if (parts[0] === "note-legali" || parts[0] === "legal-notice") return { kind: "legal", lang, slug: "legal" };
    return { kind: "home", lang };
  }

  const project = params.get("project");
  if (project && projectSlugs.has(project)) return { kind: "detail", lang: queryLang, detailKind: "project", slug: project };
  const lab = params.get("lab");
  if (lab && labSlugs.has(lab)) return { kind: "detail", lang: queryLang, detailKind: "lab", slug: lab };
  const note = params.get("note");
  if (note && hasResearchNoteId(note)) return { kind: "note", lang: queryLang, noteId: note };
  if (params.get("notes") === "1") return { kind: "notesIndex", lang: queryLang };
  const legal = params.get("legal");
  if (legal === "privacy" || legal === "cookies" || legal === "legal") return { kind: "legal", lang: queryLang, slug: legal };
  return { kind: "home", lang: queryLang };
}

type SeoManifest = typeof import("./seo-manifest.json");

function copyFor(route: SiteRoute, manifest: SeoManifest): { title: string; description: string } {
  if (route.kind === "home") return manifest.home[route.lang];
  if (route.kind === "businessCard") {
    const card = businessCards[route.person];
    return {
      title: `${card.name} — ${card.role} | EMPV`,
      description: `${card.name}, ${card.role} at EMPV. Contatti, WhatsApp, email, LinkedIn e vCard in un'unica pagina.`,
    };
  }
  if (route.kind === "detail") {
    const item = manifest.details[route.slug as keyof typeof manifest.details];
    return item?.[route.lang] ?? manifest.home[route.lang];
  }
  if (route.kind === "sectionIndex") return manifest.sections[route.section][route.lang];
  if (route.kind === "notesIndex") {
    const copy = manifest.researchNotes.index[route.lang];
    return (route.page ?? 1) > 1 ? { ...copy, title: `${copy.title} — ${route.lang === "it" ? "Pagina" : "Page"} ${route.page}`, description: `${copy.description} ${route.lang === "it" ? "Pagina" : "Page"} ${route.page}.` } : copy;
  }
  if (route.kind === "processPage") return manifest.processPage[route.lang];
  if (route.kind === "servicesPage") return manifest.servicesPage[route.lang];
  if (route.kind === "commercial") return manifest.commercial[route.slug][route.lang];
  if (route.kind === "aiConsultingPage") return manifest.aiConsultingPage[route.lang];
  if (route.kind === "aiActPage") return manifest.aiActPage[route.lang];
  if (route.kind === "note") {
    const item = manifest.researchNotes.notes[route.noteId as keyof typeof manifest.researchNotes.notes];
    return item?.[route.lang] ?? manifest.researchNotes.index[route.lang];
  }
  return manifest.legal[route.slug][route.lang];
}

function meta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) { el = document.createElement("meta"); document.head.appendChild(el); }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function link(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) { el = document.createElement("link"); document.head.appendChild(el); }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function applySeo(route: SiteRoute, manifest: SeoManifest) {
  const copy = copyFor(route, manifest);
  const canonical = canonicalUrl(route);
  const it = canonicalUrl({ ...route, lang: "it" } as SiteRoute);
  const en = canonicalUrl({ ...route, lang: "en" } as SiteRoute);
  const card = route.kind === "businessCard" ? businessCards[route.person] : null;
  const shareImage = card ? `${SITE_URL}/${card.photo}`.replace(/([^:]\/)\/+/, "$1") : null;
  document.documentElement.lang = route.lang;
  document.title = copy.title;

  meta('meta[name="description"]', { name: "description", content: copy.description });
  meta('meta[name="robots"]', { name: "robots", content: route.kind === "legal" ? "noindex,follow" : "index,follow,max-image-preview:large" });
  link('link[rel="canonical"]', { rel: "canonical", href: canonical });

  if (route.kind !== "businessCard") {
    link('link[rel="alternate"][hreflang="it"]', { rel: "alternate", hreflang: "it", href: it });
    link('link[rel="alternate"][hreflang="en"]', { rel: "alternate", hreflang: "en", href: en });
    link('link[rel="alternate"][hreflang="x-default"]', { rel: "alternate", hreflang: "x-default", href: it });
  }

  meta('meta[property="og:title"]', { property: "og:title", content: copy.title });
  meta('meta[property="og:description"]', { property: "og:description", content: copy.description });
  meta('meta[property="og:type"]', { property: "og:type", content: route.kind === "businessCard" ? "profile" : route.kind === "detail" || route.kind === "note" ? "article" : "website" });
  meta('meta[property="og:url"]', { property: "og:url", content: canonical });
  meta('meta[property="og:site_name"]', { property: "og:site_name", content: "EMPV" });
  meta('meta[property="og:locale"]', { property: "og:locale", content: route.lang === "it" ? "it_IT" : "en_GB" });
  if (shareImage) {
    meta('meta[property="og:image"]', { property: "og:image", content: shareImage });
    meta('meta[property="og:image:alt"]', { property: "og:image:alt", content: card!.name });
  }
  meta('meta[name="twitter:card"]', { name: "twitter:card", content: shareImage ? "summary_large_image" : "summary" });
  meta('meta[name="twitter:title"]', { name: "twitter:title", content: copy.title });
  meta('meta[name="twitter:description"]', { name: "twitter:description", content: copy.description });
  if (shareImage) meta('meta[name="twitter:image"]', { name: "twitter:image", content: shareImage });
}

export function SeoHead({ route }: { route: SiteRoute }) {
  useEffect(() => {
    // The static build already supplies the exact metadata for every canonical URL.
    // Only development and legacy query URLs need the full bilingual catalogue.
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical?.href === canonicalUrl(route)) return;
    let active = true;
    import("./seo-manifest.json?raw").then(({ default: raw }) => {
      if (active) applySeo(route, JSON.parse(raw));
    });
    return () => { active = false; };
  }, [route]);
  return null;
}
