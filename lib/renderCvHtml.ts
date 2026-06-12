import type { ContactIconType, ContactItem, CvData, Language, LocalizedText, SectionControl } from "./cvTypes";

export const labels: Record<Language, Record<string, string>> = {
  en: {
    objective: "Objective",
    experience: "Experience",
    education: "Education",
    skills: "Technical Skills",
    languages: "Languages",
    page: "Page"
  },
  de: {
    objective: "Zielsetzung",
    experience: "Erfahrung",
    education: "Bildung",
    skills: "Technische Kenntnisse",
    languages: "Sprachen",
    page: "Seite"
  }
};

export function t(value: LocalizedText | undefined, lang: Language): string {
  if (!value) return "";
  return value[lang] || value.en || value.de || "";
}

function escapeHtml(input: string): string {
  return String(input || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function link(label: string, href: string): string {
  const safeHref = escapeHtml(href);
  const cleanLabel = label.trim() || href.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return `<a href="${safeHref}">${escapeHtml(cleanLabel)}</a>`;
}

function contactIcon(type: ContactIconType): string {
  const svgIcon = (viewBox: string, paths: string) =>
    `<span class="icon brand-icon" aria-hidden="true"><svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img">${paths}</svg></span>`;

  const icons: Record<ContactIconType, string> = {
    location: svgIcon("0 0 24 24", `<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/>`),
    email: svgIcon("0 0 24 24", `<path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/>`),
    phone: svgIcon("0 0 24 24", `<path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.24.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2Z"/>`),
    linkedin: svgIcon("0 0 24 24", `<path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8h4v16h-4V8Zm7.5 0h3.8v2.2h.05c.53-1 1.85-2.2 3.8-2.2 4.07 0 4.85 2.68 4.85 6.17V24h-4v-8.72c0-2.08-.04-4.75-2.9-4.75-2.9 0-3.35 2.27-3.35 4.6V24h-4V8Z"/>`),
    github: svgIcon("0 0 24 24", `<path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.38-3.88-1.38-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.76.4-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .98-.31 3.19 1.18.93-.26 1.92-.39 2.91-.39.99 0 1.98.13 2.91.39 2.21-1.49 3.18-1.18 3.18-1.18.64 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.42.36.79 1.07.79 2.16v3.04c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>`),
    scholar: svgIcon("0 0 24 24", `<path d="M12 2 2 7.1l10 5.1 8.2-4.18V14h1.8V7.1L12 2Z"/><path d="M5.2 10.15v4.25c0 2.16 3.05 4.1 6.8 4.1s6.8-1.94 6.8-4.1v-4.25L12 13.62l-6.8-3.47Z"/>`),
    website: svgIcon("0 0 24 24", `<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.93 6h-3.04a15.7 15.7 0 0 0-1.42-3.18A8.04 8.04 0 0 1 18.93 8ZM12 4.04c.83 1.2 1.48 2.53 1.86 3.96h-3.72A13.84 13.84 0 0 1 12 4.04ZM4.26 14A8.5 8.5 0 0 1 4 12c0-.69.09-1.36.26-2h3.43A16.9 16.9 0 0 0 7.56 12c0 .68.05 1.35.13 2H4.26Zm.81 2h3.04c.35 1.14.83 2.2 1.42 3.18A8.04 8.04 0 0 1 5.07 16Zm3.04-8H5.07a8.04 8.04 0 0 1 4.46-3.18A15.7 15.7 0 0 0 8.11 8ZM12 19.96A13.84 13.84 0 0 1 10.14 16h3.72A13.84 13.84 0 0 1 12 19.96ZM14.29 14H9.71A14.7 14.7 0 0 1 9.56 12c0-.7.05-1.37.15-2h4.58c.1.63.15 1.3.15 2s-.05 1.37-.15 2Zm.18 5.18c.59-.98 1.07-2.04 1.42-3.18h3.04a8.04 8.04 0 0 1-4.46 3.18ZM16.31 14c.08-.65.13-1.32.13-2s-.05-1.35-.13-2h3.43c.17.64.26 1.31.26 2s-.09 1.36-.26 2h-3.43Z"/>`),
    custom: `<span class="icon text-brand" aria-hidden="true">•</span>`
  };
  return icons[type] || icons.custom;
}

function section(control: SectionControl, fallbackTitle: string, body: string, lang: Language): string {
  if (!control.enabled || !body.trim()) return "";
  const title = t(control.title, lang) || fallbackTitle;
  return `<section class="cv-section"><h2>${escapeHtml(title)}</h2>${body}</section>`;
}

function bulletList(items: string[]): string {
  const visible = items.map((item) => item.trim()).filter(Boolean);
  if (!visible.length) return "";
  return `<ul>${visible.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function contactHref(item: ContactItem, lang: Language): string {
  const value = t(item.value, lang).trim();
  const url = item.url.trim();
  if (url) return url;
  if (item.type === "email" && value) return `mailto:${value}`;
  if (item.type === "phone" && value) return `tel:${value.replace(/[^+0-9]/g, "")}`;
  return "";
}

function contactHtml(item: ContactItem, lang: Language): string {
  const value = t(item.value, lang).trim();
  const label = t(item.label, lang).trim();
  const display = value || label;
  if (!item.enabled || !display) return "";
  const href = contactHref(item, lang);
  const content = href ? link(display, href) : escapeHtml(display);
  return `<span>${contactIcon(item.type)} ${content}</span>`;
}

function hasEntryText(...values: string[]): boolean {
  return values.some((value) => value.trim().length > 0);
}

export function renderCvBody(data: CvData, lang: Language): string {
  const L = labels[lang];
  const personal = data.personal;
  const contacts = (personal.contacts || []).map((item) => contactHtml(item, lang)).filter(Boolean).join("");

  const exp = data.experience
    .map((item) => {
      const role = t(item.role, lang);
      const city = t(item.city, lang);
      const date = t(item.date, lang);
      const department = t(item.department, lang);
      const project = t(item.project, lang);
      const bullets = bulletList(item.bullets.map((b) => t(b, lang)));
      if (!hasEntryText(role, item.company, city, date, department, project) && !bullets) return "";
      return `<div class="entry avoid-break">
        <div class="entry-grid">
          <div>
            ${role ? `<div class="role">${escapeHtml(role)}</div>` : ""}
            ${item.company ? `<div class="subline">${escapeHtml(item.company)}</div>` : ""}
            ${department ? `<div class="subline italic">${escapeHtml(department)}</div>` : ""}
            ${project ? `<div class="subline italic">${escapeHtml(project)}</div>` : ""}
          </div>
          ${city || date ? `<div class="dateplace">${city ? `<div><em>${escapeHtml(city)}</em></div>` : ""}${date ? `<div><em>${escapeHtml(date)}</em></div>` : ""}</div>` : ""}
        </div>
        ${bullets}
      </div>`;
    })
    .filter(Boolean)
    .join("");

  const edu = data.education
    .map((item) => {
      const institution = t(item.institution, lang);
      const degree = t(item.degree, lang);
      const date = t(item.date, lang);
      const bullets = bulletList(item.bullets.map((b) => t(b, lang)));
      if (!hasEntryText(institution, degree, date) && !bullets) return "";
      return `<div class="entry avoid-break">
        <div class="entry-grid">
          <div>
            ${institution ? `<div class="role">${escapeHtml(institution)}</div>` : ""}
            ${degree ? `<div class="subline italic">${escapeHtml(degree)}</div>` : ""}
          </div>
          ${date ? `<div class="dateplace"><em>${escapeHtml(date)}</em></div>` : ""}
        </div>
        ${bullets}
      </div>`;
    })
    .filter(Boolean)
    .join("");

  const skills = data.skills
    .map((skill) => {
      const label = t(skill.label, lang);
      const value = t(skill.value, lang);
      if (!hasEntryText(label, value)) return "";
      return `<p class="skill-line">${label ? `<strong>${escapeHtml(label)}:</strong> ` : ""}${escapeHtml(value)}</p>`;
    })
    .filter(Boolean)
    .join("");

  const customSections = (data.customSections || [])
    .map((custom) => {
      if (!custom.enabled) return "";
      const body = t(custom.body, lang).trim();
      const bullets = bulletList(custom.bullets.map((b) => t(b, lang)));
      const content = `${body ? `<p>${escapeHtml(body)}</p>` : ""}${bullets}`;
      if (!content.trim()) return "";
      return section({ enabled: true, title: custom.title }, "Custom Section", content, lang);
    })
    .filter(Boolean)
    .join("");

  const languageText = t(data.languages, lang).trim();
  const footerName = data.settings.footerName.trim() || personal.name;

  return `
    <article class="cv-page">
      ${data.settings.showToday ? `<div class="updated">${new Date().toLocaleDateString(lang === "de" ? "de-DE" : "en-GB")}</div>` : ""}
      <header class="cv-header">
        <h1>${escapeHtml(personal.name)}</h1>
        ${contacts ? `<div class="contacts">${contacts}</div>` : ""}
      </header>
      ${section(data.settings.sections.objective, L.objective, t(data.objective, lang) ? `<p>${escapeHtml(t(data.objective, lang))}</p>` : "", lang)}
      ${section(data.settings.sections.experience, L.experience, exp, lang)}
      ${section(data.settings.sections.education, L.education, edu, lang)}
      ${section(data.settings.sections.skills, L.skills, skills, lang)}
      ${customSections}
      ${section(data.settings.sections.languages, L.languages, languageText ? `<p><strong>${escapeHtml(t(data.settings.sections.languages.title, lang) || L.languages)}:</strong> ${escapeHtml(languageText)}</p>` : "", lang)}
      <footer>${escapeHtml(footerName)} - ${escapeHtml(L.page)} <span class="pageNumber"></span></footer>
    </article>
  `;
}

export function cvCss(): string {
  return `
    :root { --primary:#004f90; --ink:#111827; --muted:#4b5563; --line:#1f2937; }
    * { box-sizing: border-box; }
    body { margin:0; background:#f3f4f6; color:var(--ink); font-family:"Latin Modern Roman", "Times New Roman", Georgia, serif; }
    a { color:#111827; text-decoration:none; }
    .cv-page { width:210mm; min-height:297mm; margin:0 auto; padding:17mm 18mm 16mm; background:white; position:relative; box-shadow:0 24px 70px rgba(15,23,42,.14); font-size:10.2pt; line-height:1.22; }
    .updated { position:absolute; right:18mm; top:8mm; color:#6b7280; font-size:8.5pt; font-style:italic; }
    .cv-header { text-align:center; margin-bottom:2.5mm; }
    .cv-header h1 { margin:0 0 3mm; font-size:24pt; line-height:1; letter-spacing:-.3pt; font-weight:700; }
    .contacts { display:flex; flex-wrap:wrap; justify-content:center; gap:2.1mm 4mm; align-items:center; font-size:9.2pt; line-height:1.25; }
    .contacts span { display:inline-flex; align-items:center; gap:1.2mm; white-space:nowrap; }
    .icon { color:#111827; min-width:10px; width:10px; height:10px; display:inline-flex; justify-content:center; align-items:center; font-family:Arial, sans-serif; font-weight:700; line-height:1; }
    .brand-icon svg { width:10px; height:10px; display:block; fill:currentColor; }
    .text-brand { font-size:7.2pt; }
    .cv-section { margin-top:4.5mm; }
    .cv-section h2 { font-size:12pt; margin:0 0 2.6mm; padding-bottom:1.1mm; border-bottom:.45pt solid var(--line); font-weight:700; }
    p { margin:0 1.8mm; }
    .entry { margin:0 1.8mm 3.6mm; }
    .entry-grid { display:grid; grid-template-columns:1fr 42mm; gap:7mm; align-items:start; }
    .role { font-weight:700; margin-bottom:.8mm; }
    .subline { color:#111827; margin-bottom:.8mm; }
    .italic { font-style:italic; }
    .dateplace { text-align:right; color:#111827; line-height:1.35; }
    ul { margin:2mm 0 0 5.5mm; padding-left:3.6mm; }
    li { margin:0 0 .85mm; padding-left:1mm; }
    li::marker { content:"○  "; font-size:8pt; }
    .skill-line { margin-bottom:2.8mm; }
    footer { position:absolute; bottom:6mm; left:0; width:100%; text-align:center; color:#6b7280; font-style:italic; font-size:8.5pt; }
    .pageNumber::after { content: counter(page); }
    .avoid-break { break-inside:avoid; page-break-inside:avoid; }
    @page { size:A4; margin:0; }
    @media print { body { background:white; } .cv-page { margin:0; box-shadow:none; width:210mm; min-height:297mm; } }
  `;
}

export function renderFullHtml(data: CvData, lang: Language): string {
  const title = `${data.personal.name} CV ${lang.toUpperCase()}`;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>${escapeHtml(title)}</title><style>${cvCss()}</style></head><body>${renderCvBody(data, lang)}</body></html>`;
}
