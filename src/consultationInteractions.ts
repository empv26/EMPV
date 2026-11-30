import type { ConsultationKind, ConsultationLang } from "./consultationMarkup";
// Only transient in-page state. No storage, analytics events or transmission of answers.
export function bindConsultation(root: HTMLElement, kind: ConsultationKind, lang: ConsultationLang) {
 const it = lang === "it";
 const input = (id: string) => root.querySelector<HTMLInputElement>("#" + id);
 const write = (id: string, value: string) => { const el = root.querySelector<HTMLElement>("#" + id); if (el) el.textContent = value; };
 const number = (n: number) => Math.round(n).toLocaleString("en-US").replaceAll(",", it ? "." : ",");
 const money = (n: number) => it ? number(n) + " €" : "€" + number(n);
 const defaults = { people:10, minutes:30, cost:30, days:220 };
 const calculate = () => {
  const p = Number(input("people")?.value ?? 10), m = Number(input("minutes")?.value ?? 30), c = Number(input("cost")?.value ?? 30), d = Number(input("days")?.value ?? 220);
  const hours = p * m * d / 60;
  write("people-o", String(p)); write("minutes-o", m + " min"); write("cost-o", money(c)); write("days-o", String(d));
  write("hours-result", number(hours)); write("money-result", money(hours*c));
  const bar = root.querySelector<HTMLElement>("#hoursbar"); if(bar) bar.style.width = Math.min(100,hours/4400*100)+"%";
 };
 const themes: Record<string,string> = it ? {inventario:"mappatura degli utilizzi",formazione:"alfabetizzazione del personale",dati:"regole per i dati e riservatezza",hr:"valutazione dei sistemi impiegati in ambito HR",clienti:"obblighi di trasparenza",responsabilita:"responsabilità e governance"} : {inventario:"inventory of AI uses",formazione:"staff AI literacy",dati:"data rules and confidentiality",hr:"assessment of systems used in HR",clienti:"transparency obligations",responsabilita:"responsibilities and governance"};
 const assess = () => {
  const checked = Array.from(root.querySelectorAll<HTMLInputElement>("#checklist input:checked")).map(el => themes[el.value]).filter(Boolean);
  write("check-title",checked.length ? (it ? "Temi da approfondire" : "Subjects to examine") : (it ? "Da dove iniziare?" : "Where to start?"));
  write("check-text",checked.length ? (it ? "In un primo incontro è utile esaminare: " : "An introductory meeting could examine: ") + checked.join("; ") + "." : (it ? "Seleziona le situazioni pertinenti per ricevere un’indicazione dei temi da approfondire." : "Select relevant situations for an indication of the subjects to examine."));
 };
 const onInput = () => { if(kind === "ai") calculate(); };
 const onChange = () => { if(kind === "act") assess(); };
 const onClick = (event: Event) => {
  const target = event.target instanceof Element ? event.target.closest("button") : null;
  if(target?.id === "calc-reset" && kind === "ai") { for(const [id,value] of Object.entries(defaults)) { const el=input(id); if(el) el.value=String(value); } calculate(); }
  if(target?.id === "check-reset" && kind === "act") { root.querySelectorAll<HTMLInputElement>("#checklist input").forEach(el => {el.checked=false;}); assess(); }
 };
 root.addEventListener("input",onInput); root.addEventListener("change",onChange); root.addEventListener("click",onClick);
 if(kind === "ai") calculate(); else assess();
 return () => {root.removeEventListener("input",onInput);root.removeEventListener("change",onChange);root.removeEventListener("click",onClick);};
}
