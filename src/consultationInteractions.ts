import type { ConsultationKind, ConsultationLang } from "./consultationMarkup";
import { PREFILL_INQUIRY_EVENT } from "./QuickContactForm";
import { trackAnalyticsEvent } from "./analytics";

// Transient in-page calculator & checklist interactions.
// Prefills the on-page inquiry form only on explicit user click; never stores or sends answers automatically.
export function bindConsultation(root: HTMLElement, kind: ConsultationKind, lang: ConsultationLang) {
  const it = lang === "it";
  const input = (id: string) => root.querySelector<HTMLInputElement>("#" + id);
  const write = (id: string, value: string) => {
    const el = root.querySelector<HTMLElement>("#" + id);
    if (el) el.textContent = value;
  };
  const number = (n: number) => Math.round(n).toLocaleString("en-US").replaceAll(",", it ? "." : ",");
  const money = (n: number) => (it ? number(n) + " €" : "€" + number(n));
  const defaults = { people: 10, minutes: 30, cost: 30, days: 220 };

  const readCalc = () => {
    const p = Number(input("people")?.value ?? 10);
    const m = Number(input("minutes")?.value ?? 30);
    const c = Number(input("cost")?.value ?? 30);
    const d = Number(input("days")?.value ?? 220);
    const hours = (p * m * d) / 60;
    return { p, m, c, d, hours, value: hours * c };
  };

  const calculate = () => {
    const { p, m, c, d, hours, value } = readCalc();
    write("people-o", String(p));
    write("minutes-o", m + " min");
    write("cost-o", money(c));
    write("days-o", String(d));
    write("hours-result", number(hours));
    write("money-result", money(value));
    const bar = root.querySelector<HTMLElement>("#hoursbar");
    if (bar) bar.style.width = Math.min(100, (hours / 4400) * 100) + "%";
  };

  const themes: Record<string, string> = it
    ? {
        inventario: "mappatura degli utilizzi",
        formazione: "alfabetizzazione del personale",
        dati: "regole per i dati e riservatezza",
        hr: "valutazione dei sistemi impiegati in ambito HR",
        clienti: "obblighi di trasparenza",
        responsabilita: "responsabilità e governance",
      }
    : {
        inventario: "inventory of AI uses",
        formazione: "staff AI literacy",
        dati: "data rules and confidentiality",
        hr: "assessment of systems used in HR",
        clienti: "transparency obligations",
        responsabilita: "responsibilities and governance",
      };

  const getCheckedThemes = () =>
    Array.from(root.querySelectorAll<HTMLInputElement>("#checklist input:checked"))
      .map((el) => themes[el.value])
      .filter(Boolean);

  const assess = () => {
    const checked = getCheckedThemes();
    write(
      "check-title",
      checked.length ? (it ? "Temi da approfondire" : "Subjects to examine") : it ? "Da dove iniziare?" : "Where to start?",
    );
    write(
      "check-text",
      checked.length
        ? (it ? "In un primo incontro è utile esaminare: " : "An introductory meeting could examine: ") + checked.join("; ") + "."
        : it
          ? "Seleziona le situazioni pertinenti per ricevere un’indicazione dei temi da approfondire."
          : "Select relevant situations for an indication of the subjects to examine.",
    );
  };

  const onInput = () => {
    if (kind === "ai") calculate();
  };
  const onChange = () => {
    if (kind === "act") assess();
  };

  const onClick = (event: Event) => {
    const targetBtn = event.target instanceof Element ? event.target.closest("button") : null;
    if (targetBtn?.id === "calc-reset" && kind === "ai") {
      for (const [id, value] of Object.entries(defaults)) {
        const el = input(id);
        if (el) el.value = String(value);
      }
      calculate();
      return;
    }
    if (targetBtn?.id === "check-reset" && kind === "act") {
      root.querySelectorAll<HTMLInputElement>("#checklist input").forEach((el) => {
        el.checked = false;
      });
      assess();
      return;
    }

    const targetLink = event.target instanceof Element ? event.target.closest("a") : null;
    if (targetLink?.id === "calc-to-form" && kind === "ai") {
      const { p, m, c, d, hours, value } = readCalc();
      const note = it
        ? `Scenario dal simulatore: ${p} persone, ${m} min/giorno su ${d} giorni (${money(c)}/h) ≈ ${number(hours)} ore/anno (${money(value)}). Vorrei verificare su quali processi reali intervenire.`
        : `Calculator scenario: ${p} people, ${m} min/day over ${d} days (${money(c)}/h) ≈ ${number(hours)} hours/year (${money(value)}). I would like to evaluate concrete workflows.`;
      window.dispatchEvent(
        new CustomEvent(PREFILL_INQUIRY_EVENT, {
          detail: { note, targetId: "ai-contact-form" },
        }),
      );
      trackAnalyticsEvent("calculator_cta_click", {
        hours: Math.round(hours),
        value_eur: Math.round(value),
      });
      return;
    }

    if (targetLink?.id === "act-to-form" && kind === "act") {
      const checked = getCheckedThemes();
      const note = checked.length
        ? it
          ? `Aree prioritarie AI Act selezionate: ${checked.join("; ")}. Vorrei valutare un assessment iniziale.`
          : `Selected AI Act priority areas: ${checked.join("; ")}. I would like to discuss an initial assessment.`
        : it
          ? "Vorrei valutare un assessment AI Act iniziale per la nostra azienda."
          : "I would like to discuss an initial AI Act assessment for our company.";
      window.dispatchEvent(
        new CustomEvent(PREFILL_INQUIRY_EVENT, {
          detail: { note, targetId: "act-contact-form" },
        }),
      );
    }
  };

  root.addEventListener("input", onInput);
  root.addEventListener("change", onChange);
  root.addEventListener("click", onClick);
  if (kind === "ai") calculate();
  else assess();
  return () => {
    root.removeEventListener("input", onInput);
    root.removeEventListener("change", onChange);
    root.removeEventListener("click", onClick);
  };
}
