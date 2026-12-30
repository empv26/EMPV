import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import type { SiteLang } from "./detailContent";
import { siteHref } from "./seo";
import { trackAnalyticsEvent } from "./analytics";
import "./quick-contact.css";

export const PREFILL_INQUIRY_EVENT = "empv:prefill-inquiry";

export type QuickContactFormProps = {
  lang: SiteLang;
  serviceName: string;
  placement: string;
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  defaultNote?: string;
};

const PHONE_DISPLAY = "+39 379 243 8705";
const PHONE_HREF = "tel:+393792438705";
const WHATSAPP_BASE = "https://wa.me/393792438705?text=";
const EMAIL_TO = "hello@empv.it";

function getLeadEndpoint(): string {
  const raw = import.meta.env.VITE_LEAD_ENDPOINT;
  return typeof raw === "string" ? raw.trim() : "";
}

export default function QuickContactForm({
  lang,
  serviceName,
  placement,
  id = "richiedi-contatto",
  eyebrow,
  title,
  intro,
  defaultNote = "",
}: QuickContactFormProps) {
  const isIt = lang === "it";
  const formId = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState(defaultNote);
  const [website, setWebsite] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [apiDelivered, setApiDelivered] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<{ note?: string; targetId?: string }>).detail;
      if (detail?.targetId && detail.targetId !== id) return;
      if (detail?.note) {
        setNote(detail.note);
        setSubmitted(false);
        setApiDelivered(false);
      }
      window.setTimeout(() => {
        nameRef.current?.focus({ preventScroll: true });
      }, 280);
    };
    window.addEventListener(PREFILL_INQUIRY_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_INQUIRY_EVENT, onPrefill);
  }, [id]);

  const cleanName = name.trim();
  const cleanContact = contact.trim();
  const cleanNote = note.trim();
  const subject = isIt
    ? `EMPV — Richiesta ${serviceName}${cleanName ? ` (${cleanName})` : ""}`
    : `EMPV — ${serviceName} inquiry${cleanName ? ` (${cleanName})` : ""}`;

  const bodyLines = isIt
    ? [
        `Servizio: ${serviceName}`,
        `Nome e azienda: ${cleanName || "-"}`,
        `Recapito: ${cleanContact || "-"}`,
        `Esigenza / processo: ${cleanNote || "Prima call tecnica di 30 minuti"}`,
        `Pagina: ${typeof window !== "undefined" ? window.location.href : "https://empv.it"}`,
      ]
    : [
        `Service: ${serviceName}`,
        `Name & company: ${cleanName || "-"}`,
        `Contact: ${cleanContact || "-"}`,
        `Workflow / goal: ${cleanNote || "Free 30-minute technical call"}`,
        `Page: ${typeof window !== "undefined" ? window.location.href : "https://empv.it"}`,
      ];
  const fullMessage = bodyLines.join("\n");

  const whatsappHref = WHATSAPP_BASE + encodeURIComponent(fullMessage);
  const gmailHref =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" +
    encodeURIComponent(EMAIL_TO) +
    "&su=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(fullMessage);
  const mailtoHref =
    "mailto:" +
    EMAIL_TO +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(fullMessage);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (website.trim()) return;
    if (!cleanName || !cleanContact) return;

    const endpoint = getLeadEndpoint();
    setCopied(false);

    if (endpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service: serviceName,
            lang,
            name: cleanName,
            contact: cleanContact,
            note: cleanNote,
            page: window.location.href,
          }),
        });
        if (res.ok) {
          setApiDelivered(true);
          setSubmitted(true);
          trackAnalyticsEvent("lead_form_submit", {
            service: serviceName,
            placement,
            mode: "api",
          });
          return;
        }
      } catch {
        // Fall back to direct channels below so the lead is never lost.
      } finally {
        setSubmitting(false);
      }
    }

    setApiDelivered(false);
    setSubmitted(true);
    trackAnalyticsEvent("lead_form_submit", {
      service: serviceName,
      placement,
      mode: "guided",
    });
  }

  async function onCopyBrief() {
    const clipboardText = `${EMAIL_TO}\n${subject}\n\n${fullMessage}`;
    try {
      await navigator.clipboard.writeText(clipboardText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  const resolvedEyebrow = eyebrow || (isIt ? "EMPV / Prima call gratuita" : "EMPV / Free intro call");
  const resolvedTitle =
    title ||
    (isIt
      ? "Prenota una call tecnica gratuita di 30 minuti."
      : "Book a free 30-minute technical call.");
  const resolvedIntro =
    intro ||
    (isIt
      ? "Raccontaci in tre righe il processo o il collo di bottiglia. Prepariamo subito il riepilogo pronto per WhatsApp o Email: rispondiamo entro 1 giorno lavorativo da Bergamo, senza impegno commerciale."
      : "Share your workflow or bottleneck in three lines. We prepare your brief ready for WhatsApp or Email and reply within 1 business day from Bergamo with no obligation.");

  return (
    <section
      className="quick-contact-section section-pad"
      id={id}
      aria-labelledby={`${formId}-title`}
    >
      <div className="quick-contact-card">
        <div className="quick-contact-info">
          <div className="quick-contact-eyebrow">{resolvedEyebrow}</div>
          <h2 id={`${formId}-title`}>{resolvedTitle}</h2>
          <p className="quick-contact-lead">{resolvedIntro}</p>

          <ul className="quick-contact-highlights">
            <li>
              {isIt
                ? "Bergamo, Lombardia e remoto in tutta Italia"
                : "Bergamo, Lombardy and remote across Italy & Europe"}
            </li>
            <li>
              {isIt
                ? "Confronto tecnico diretto, senza venditori intermedi"
                : "Direct technical discussion, no sales intermediaries"}
            </li>
            <li>
              {isIt
                ? "Risposta entro 1 giorno lavorativo"
                : "Reply within 1 business day"}
            </li>
          </ul>

          <div className="quick-contact-direct" aria-label={isIt ? "Canali diretti EMPV" : "EMPV direct channels"}>
            <a href={PHONE_HREF} data-contact-placement={`${placement}_direct`}>
              <Phone size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a
              href={`https://wa.me/393792438705?text=${encodeURIComponent(
                isIt
                  ? `Buongiorno, vorrei prenotare una call gratuita di 30 min su ${serviceName}.`
                  : `Hello, I would like to schedule a free 30-min call about ${serviceName}.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              data-contact-placement={`${placement}_direct`}
            >
              <MessageCircle size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a href={`mailto:${EMAIL_TO}?subject=${encodeURIComponent(subject)}`} data-contact-placement={`${placement}_direct`}>
              <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>{EMAIL_TO}</span>
            </a>
          </div>
        </div>

        <form className="quick-contact-form" onSubmit={onSubmit}>
          <div className="quick-contact-hp" aria-hidden="true">
            <label htmlFor={`${formId}-website`}>Website</label>
            <input
              id={`${formId}-website`}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="quick-contact-field">
            <label htmlFor={`${formId}-name`}>
              {isIt ? "Nome e azienda *" : "Name and company *"}
            </label>
            <input
              ref={nameRef}
              id={`${formId}-name`}
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder={isIt ? "Es. Marco Rossi — Officine Rossi Srl" : "e.g. Marco Rossi — Rossi Industrial"}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="quick-contact-field">
            <label htmlFor={`${formId}-contact`}>
              {isIt ? "Email aziendale o telefono *" : "Work email or phone *"}
            </label>
            <input
              id={`${formId}-contact`}
              name="contact"
              type="text"
              required
              autoComplete="email"
              placeholder={isIt ? "marco@azienda.it oppure +39 333 ..." : "marco@company.com or +39 ..."}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />
          </div>

          <div className="quick-contact-field">
            <label htmlFor={`${formId}-note`}>
              {isIt ? "Quale processo o attività vuoi migliorare?" : "Which workflow or challenge do you want to address?"}
            </label>
            <textarea
              id={`${formId}-note`}
              name="note"
              rows={3}
              placeholder={
                isIt
                  ? "Es. Preventivi da email, integrazione gestionale, AI su documenti tecnici, adeguamento AI Act..."
                  : "e.g. Email quote intake, ERP integration, local AI over technical manuals, AI Act assessment..."
              }
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <button type="submit" className="quick-contact-submit" disabled={submitting}>
            <span>
              {submitting
                ? isIt
                  ? "Invio in corso..."
                  : "Sending..."
                : isIt
                  ? "Prepara e invia richiesta"
                  : "Prepare and send request"}
            </span>
            <span className="quick-contact-submit-icon" aria-hidden="true">
              <ArrowUpRight size={17} strokeWidth={1.8} />
            </span>
          </button>

          <p className="quick-contact-privacy">
            {isIt
              ? "I dati inseriti servono solo a preparare il tuo messaggio (nessun salvataggio sul sito). "
              : "Entered details are only used to compose your message (nothing is stored on this site). "}
            <a href={siteHref({ kind: "legal", lang, slug: "privacy" })}>Privacy policy</a>
          </p>

          {submitted && (
            <div className="quick-contact-result" role="status" aria-live="polite">
              {apiDelivered ? (
                <p className="quick-contact-result-title">
                  {isIt
                    ? "Richiesta inviata correttamente. Ti rispondiamo entro 1 giorno lavorativo."
                    : "Request sent. We will get back to you within 1 business day."}
                </p>
              ) : (
                <>
                  <p className="quick-contact-result-title">
                    {isIt
                      ? "Riepilogo pronto — scegli il canale più comodo per inviarlo subito:"
                      : "Your brief is ready — pick your preferred channel to send it now:"}
                  </p>
                  <div className="quick-contact-dispatch">
                    <a
                      className="quick-contact-channel is-primary"
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-contact-placement={`${placement}_form`}
                    >
                      <MessageCircle size={16} strokeWidth={1.7} aria-hidden="true" />
                      <span>{isIt ? "Invia su WhatsApp" : "Send via WhatsApp"}</span>
                    </a>
                    <a
                      className="quick-contact-channel"
                      href={gmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-contact-placement={`${placement}_form`}
                    >
                      <Mail size={16} strokeWidth={1.7} aria-hidden="true" />
                      <span>{isIt ? "Apri in Gmail Web" : "Open in Gmail Web"}</span>
                    </a>
                    <a
                      className="quick-contact-channel"
                      href={mailtoHref}
                      data-contact-placement={`${placement}_form`}
                    >
                      <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />
                      <span>{isIt ? "App Email" : "Email App"}</span>
                    </a>
                    <button type="button" className="quick-contact-channel" onClick={onCopyBrief}>
                      {copied ? (
                        <Check size={16} strokeWidth={1.8} aria-hidden="true" />
                      ) : (
                        <Copy size={16} strokeWidth={1.7} aria-hidden="true" />
                      )}
                      <span>
                        {copied
                          ? isIt
                            ? "Copiato ✓"
                            : "Copied ✓"
                          : isIt
                            ? "Copia testo + email"
                            : "Copy brief + email"}
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
