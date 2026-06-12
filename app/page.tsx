"use client";

import { ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import { defaultCv } from "@/lib/defaultCv";
import type { ContactIconType, ContactItem, CvData, CustomSection, Education, Experience, Language, LocalizedText, SectionControl, SkillGroup } from "@/lib/cvTypes";
import { labels, renderFullHtml, t } from "@/lib/renderCvHtml";

const STORAGE_KEY = "ajay-private-cv-saas-flexible-v2";

type Tab = "profile" | "sections" | "experience" | "education" | "skills" | "settings";
type BuiltInSectionKey = "objective" | "experience" | "education" | "skills" | "languages";

const emptyLocalized = (): LocalizedText => ({ en: "", de: "" });
const makeId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const contactTypeOptions: { value: ContactIconType; label: string }[] = [
  { value: "location", label: "Location" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "github", label: "GitHub" },
  { value: "scholar", label: "Google Scholar / Academic" },
  { value: "website", label: "Website / Portfolio" },
  { value: "custom", label: "Custom" }
];

const builtInSections: { key: BuiltInSectionKey; label: string }[] = [
  { key: "objective", label: "Objective / Summary" },
  { key: "experience", label: "Experience" },
  { key: "education", label: "Education" },
  { key: "skills", label: "Skills" },
  { key: "languages", label: "Languages" }
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [data, setData] = useState<CvData>(defaultCv);
  const [tab, setTab] = useState<Tab>("profile");
  const [status, setStatus] = useState("Ready");
  const [isExporting, setIsExporting] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setData(JSON.parse(saved));
        setStatus("Loaded saved browser draft");
      } catch {
        setStatus("Saved draft was invalid, loaded default CV");
      }
    }
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setStatus("Autosaved locally");
    }, 450);
    return () => window.clearTimeout(id);
  }, [data]);

  const previewHtml = useMemo(() => renderFullHtml(data, language), [data, language]);

  function patchData(mutator: (draft: CvData) => void) {
    setData((current) => {
      const next = clone(current);
      mutator(next);
      return next;
    });
  }

  function updateLocalized(target: LocalizedText, value: string) {
    target[language] = value;
  }

  async function downloadPdf() {
    setIsExporting(true);
    setStatus("Generating PDF...");
    try {
      const response = await fetch("/api/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data, language })
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.fix || error.details || "PDF export failed");
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${data.personal.name.replace(/[^a-z0-9]+/gi, "-")}-${language}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setStatus("PDF downloaded");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "PDF export failed");
    } finally {
      setIsExporting(false);
    }
  }

  function openPrintView() {
    const popup = window.open("", "_blank", "noopener,noreferrer,width=900,height=1200");
    if (!popup) {
      setStatus("Popup blocked. Allow popups or use Download HTML.");
      return;
    }
    popup.document.open();
    popup.document.write(previewHtml);
    popup.document.close();
    popup.focus();
    setTimeout(() => popup.print(), 600);
    setStatus("Opened print view. Choose Save as PDF in the print dialog.");
  }

  function downloadHtml() {
    const blob = new Blob([previewHtml], { type: "text/html;charset=utf-8" });
    downloadBlob(blob, `${data.personal.name.replace(/[^a-z0-9]+/gi, "-")}-${language}.html`);
    setStatus("HTML downloaded");
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
    downloadBlob(blob, "ajay-cv-data-flexible.json");
    setStatus("JSON backup exported");
  }

  function importJson(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        setData(parsed);
        setStatus("Imported CV JSON");
      } catch {
        setStatus("Invalid JSON file");
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  }

  function downloadBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  const tabButtons: { key: Tab; label: string }[] = [
    { key: "profile", label: "Profile" },
    { key: "sections", label: "Sections" },
    { key: "experience", label: labels[language].experience },
    { key: "education", label: labels[language].education },
    { key: "skills", label: labels[language].skills },
    { key: "settings", label: "Settings" }
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,.3),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(14,165,233,.2),_transparent_30%)]" />
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-[1800px] flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs font-semibold text-blue-100">Private flexible CV Maker</div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Ajay CV Studio</h1>
            <p className="mt-1 text-sm text-slate-300">Every contact item and section is editable, optional, and language-aware.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LanguageToggle language={language} setLanguage={setLanguage} />
            <Button onClick={downloadPdf} disabled={isExporting} intent="primary">{isExporting ? "Generating..." : "Download PDF"}</Button>
            <Button onClick={openPrintView}>Print / Save PDF</Button>
            <Button onClick={downloadHtml}>Download HTML</Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1800px] gap-4 px-4 py-4 xl:grid-cols-[540px_1fr]">
        <aside className="rounded-3xl border border-white/10 bg-white/[.06] p-4 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="mb-4 grid grid-cols-3 gap-2 sm:grid-cols-6 xl:grid-cols-3">
            {tabButtons.map((item) => (
              <button
                key={item.key}
                onClick={() => setTab(item.key)}
                className={`rounded-2xl px-3 py-2 text-sm font-semibold transition ${tab === item.key ? "bg-blue-500 text-white" : "bg-white/10 text-slate-200 hover:bg-white/15"}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mb-4 rounded-2xl border border-white/10 bg-slate-900/70 p-3 text-xs text-slate-300">
            <div className="flex items-center justify-between gap-3">
              <span className="truncate">Status: {status}</span>
              <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-emerald-200">Local only</span>
            </div>
          </div>

          {tab === "profile" && <ProfileEditor data={data} patchData={patchData} language={language} updateLocalized={updateLocalized} />}
          {tab === "sections" && <SectionsEditor data={data} patchData={patchData} language={language} updateLocalized={updateLocalized} />}
          {tab === "experience" && <ExperienceEditor data={data} patchData={patchData} language={language} updateLocalized={updateLocalized} />}
          {tab === "education" && <EducationEditor data={data} patchData={patchData} language={language} updateLocalized={updateLocalized} />}
          {tab === "skills" && <SkillsEditor data={data} patchData={patchData} language={language} updateLocalized={updateLocalized} />}
          {tab === "settings" && (
            <SettingsEditor
              data={data}
              patchData={patchData}
              onReset={() => {
                setData(defaultCv);
                window.localStorage.removeItem(STORAGE_KEY);
                setStatus("Reset to flexible default CV");
              }}
              onExportJson={exportJson}
              onImportClick={() => fileRef.current?.click()}
            />
          )}

          <input ref={fileRef} type="file" accept="application/json" onChange={importJson} className="hidden" />
        </aside>

        <section className="rounded-3xl border border-white/10 bg-slate-100 p-3 shadow-2xl shadow-black/20">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-slate-900 shadow-sm">
            <div>
              <div className="text-sm font-bold">Live CV Preview</div>
              <div className="text-xs text-slate-500">A4 preview using the same HTML/CSS sent to the PDF exporter</div>
            </div>
            <div className="flex gap-2 text-xs font-semibold text-slate-600">
              <span className="rounded-full bg-slate-100 px-3 py-1">{language === "en" ? "English" : "Deutsch"}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1">A4</span>
            </div>
          </div>
          <div className="preview-shell h-[calc(100vh-190px)] min-h-[720px] overflow-hidden rounded-2xl bg-slate-200">
            <iframe title="CV preview" srcDoc={previewHtml} />
          </div>
        </section>
      </div>
    </main>
  );
}

function LanguageToggle({ language, setLanguage }: { language: Language; setLanguage: (lang: Language) => void }) {
  return (
    <div className="flex rounded-2xl border border-white/10 bg-white/10 p-1">
      {(["en", "de"] as Language[]).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`rounded-xl px-4 py-2 text-sm font-bold transition ${language === lang ? "bg-white text-slate-950" : "text-slate-200 hover:bg-white/10"}`}
        >
          {lang === "en" ? "English" : "Deutsch"}
        </button>
      ))}
    </div>
  );
}

function Button({ children, onClick, disabled, intent = "secondary" }: { children: React.ReactNode; onClick: () => void; disabled?: boolean; intent?: "primary" | "secondary" | "danger" }) {
  const style = intent === "primary" ? "bg-blue-500 text-white hover:bg-blue-400" : intent === "danger" ? "bg-rose-500 text-white hover:bg-rose-400" : "bg-white/10 text-slate-100 hover:bg-white/15";
  return (
    <button onClick={onClick} disabled={disabled} className={`rounded-2xl px-4 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${style}`}>
      {children}
    </button>
  );
}

function Field({ label, value, onChange, textarea = false, placeholder, rows = 4 }: { label: string; value: string; onChange: (value: string) => void; textarea?: boolean; placeholder?: string; rows?: number }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-300">{label}</span>
      {textarea ? (
        <textarea value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} rows={rows} className="focus-ring w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500" />
      ) : (
        <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className="focus-ring w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500" />
      )}
    </label>
  );
}

function SelectField<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (value: T) => void; options: { value: T; label: string }[] }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-300">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value as T)} className="focus-ring w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none">
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}

function ToggleField({ label, checked, onChange, help }: { label: string; checked: boolean; onChange: (checked: boolean) => void; help?: string }) {
  return (
    <label className="flex items-start gap-3 rounded-2xl bg-slate-950/70 p-3 text-sm font-semibold">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1" />
      <span>
        <span className="block">{label}</span>
        {help ? <span className="mt-1 block text-xs font-normal leading-5 text-slate-400">{help}</span> : null}
      </span>
    </label>
  );
}

function Panel({ title, children, actions }: { title: string; children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="mb-4 rounded-3xl border border-white/10 bg-slate-900/70 p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold">{title}</h2>
        {actions}
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

type EditorProps = {
  data: CvData;
  patchData: (mutator: (draft: CvData) => void) => void;
  language: Language;
  updateLocalized: (target: LocalizedText, value: string) => void;
};

function ProfileEditor({ data, patchData, language, updateLocalized }: EditorProps) {
  function addContact() {
    patchData((d) => {
      d.personal.contacts.push({
        id: makeId("contact"),
        type: "custom",
        label: { en: "Custom", de: "Benutzerdefiniert" },
        value: emptyLocalized(),
        url: "",
        enabled: true
      });
    });
  }

  return (
    <Panel title="Profile & Contact Header" actions={<Button onClick={addContact} intent="primary">Add Contact</Button>}>
      <Field label="Name" value={data.personal.name} onChange={(value) => patchData((d) => { d.personal.name = value; d.settings.footerName = value; })} />
      <div className="rounded-2xl bg-blue-500/10 p-3 text-xs leading-5 text-blue-100">
        Contact rows are now fully optional. Disable or delete anything you do not want in a specific CV. Empty items will not appear in the PDF.
      </div>
      {data.personal.contacts.map((item: ContactItem, index: number) => (
        <EntryCard
          key={item.id}
          title={`${item.enabled ? "Shown" : "Hidden"} · ${t(item.label, language) || item.type}`}
          subtitle={t(item.value, language) || item.url || "No display text"}
          onDelete={() => patchData((d) => { d.personal.contacts.splice(index, 1); })}
          onClone={() => patchData((d) => { d.personal.contacts.splice(index + 1, 0, { ...clone(item), id: makeId("contact") }); })}
          onUp={() => patchData((d) => { if (index > 0) [d.personal.contacts[index - 1], d.personal.contacts[index]] = [d.personal.contacts[index], d.personal.contacts[index - 1]]; })}
          onDown={() => patchData((d) => { if (index < d.personal.contacts.length - 1) [d.personal.contacts[index + 1], d.personal.contacts[index]] = [d.personal.contacts[index], d.personal.contacts[index + 1]]; })}
        >
          <ToggleField label="Show this contact item" checked={item.enabled} onChange={(checked) => patchData((d) => { d.personal.contacts[index].enabled = checked; })} />
          <SelectField<ContactIconType> label="Icon / type" value={item.type} onChange={(value) => patchData((d) => { d.personal.contacts[index].type = value; })} options={contactTypeOptions} />
          <Field label={`Editor label (${language})`} value={t(item.label, language)} onChange={(value) => patchData((d) => updateLocalized(d.personal.contacts[index].label, value))} />
          <Field label={`Display text on CV (${language})`} value={t(item.value, language)} onChange={(value) => patchData((d) => updateLocalized(d.personal.contacts[index].value, value))} placeholder="Example: Ajay Hebbur Ravindra" />
          <Field label="Link / URL / override href" value={item.url} onChange={(value) => patchData((d) => { d.personal.contacts[index].url = value; })} placeholder="Leave empty for location, email, or phone auto-link" />
        </EntryCard>
      ))}
    </Panel>
  );
}

function SectionsEditor({ data, patchData, language, updateLocalized }: EditorProps) {
  function addCustomSection() {
    patchData((d) => {
      d.customSections.push({
        id: makeId("custom"),
        enabled: true,
        title: { en: "New Section", de: "Neuer Abschnitt" },
        body: emptyLocalized(),
        bullets: []
      });
    });
  }

  return (
    <>
      <Panel title="Section Visibility & Titles">
        {builtInSections.map((section) => (
          <SectionControlEditor
            key={section.key}
            label={section.label}
            control={data.settings.sections[section.key]}
            language={language}
            onToggle={(enabled) => patchData((d) => { d.settings.sections[section.key].enabled = enabled; })}
            onTitle={(value) => patchData((d) => updateLocalized(d.settings.sections[section.key].title, value))}
          />
        ))}
      </Panel>

      <Panel title="Objective / Summary Text">
        <Field label={`Objective text (${language})`} textarea rows={7} value={t(data.objective, language)} onChange={(value) => patchData((d) => updateLocalized(d.objective, value))} />
      </Panel>

      <Panel title="Custom Sections" actions={<Button onClick={addCustomSection} intent="primary">Add Custom Section</Button>}>
        {data.customSections.length === 0 ? (
          <div className="rounded-2xl bg-slate-950/60 p-3 text-sm text-slate-300">No custom sections yet. Add Projects, Certifications, Publications, Awards, or anything else you need.</div>
        ) : null}
        {data.customSections.map((item: CustomSection, index: number) => (
          <EntryCard
            key={item.id}
            title={`${item.enabled ? "Shown" : "Hidden"} · ${t(item.title, language) || "Custom Section"}`}
            subtitle={t(item.body, language)}
            onDelete={() => patchData((d) => { d.customSections.splice(index, 1); })}
            onClone={() => patchData((d) => { d.customSections.splice(index + 1, 0, { ...clone(item), id: makeId("custom") }); })}
            onUp={() => patchData((d) => { if (index > 0) [d.customSections[index - 1], d.customSections[index]] = [d.customSections[index], d.customSections[index - 1]]; })}
            onDown={() => patchData((d) => { if (index < d.customSections.length - 1) [d.customSections[index + 1], d.customSections[index]] = [d.customSections[index], d.customSections[index + 1]]; })}
          >
            <ToggleField label="Show this custom section" checked={item.enabled} onChange={(checked) => patchData((d) => { d.customSections[index].enabled = checked; })} />
            <Field label={`Section title (${language})`} value={t(item.title, language)} onChange={(value) => patchData((d) => updateLocalized(d.customSections[index].title, value))} />
            <Field label={`Paragraph text (${language})`} textarea value={t(item.body, language)} onChange={(value) => patchData((d) => updateLocalized(d.customSections[index].body, value))} />
            <BulletsEditor bullets={item.bullets} language={language} onChange={(bulletIndex, value) => patchData((d) => updateLocalized(d.customSections[index].bullets[bulletIndex], value))} onAdd={() => patchData((d) => d.customSections[index].bullets.push(emptyLocalized()))} onDelete={(bulletIndex) => patchData((d) => d.customSections[index].bullets.splice(bulletIndex, 1))} />
          </EntryCard>
        ))}
      </Panel>
    </>
  );
}

function SectionControlEditor({ label, control, language, onToggle, onTitle }: { label: string; control: SectionControl; language: Language; onToggle: (enabled: boolean) => void; onTitle: (value: string) => void }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-3">
      <ToggleField label={`Show ${label}`} checked={control.enabled} onChange={onToggle} />
      <div className="mt-3">
        <Field label={`Section title (${language})`} value={t(control.title, language)} onChange={onTitle} />
      </div>
    </div>
  );
}

function ExperienceEditor({ data, patchData, language, updateLocalized }: EditorProps) {
  function addExperience() {
    patchData((d) => {
      d.experience.unshift({
        id: makeId("exp"),
        city: emptyLocalized(),
        date: emptyLocalized(),
        role: { en: "New Experience", de: "Neue Erfahrung" },
        company: "",
        department: emptyLocalized(),
        project: emptyLocalized(),
        bullets: [{ en: "Describe your impact", de: "Beschreiben Sie Ihren Beitrag" }]
      });
    });
  }

  return (
    <Panel title={t(data.settings.sections.experience.title, language) || labels[language].experience} actions={<Button onClick={addExperience} intent="primary">Add</Button>}>
      {data.experience.map((item: Experience, index: number) => (
        <EntryCard
          key={item.id}
          title={t(item.role, language) || "Experience"}
          subtitle={`${item.company} · ${t(item.date, language)}`}
          onDelete={() => patchData((d) => { d.experience.splice(index, 1); })}
          onClone={() => patchData((d) => { d.experience.splice(index + 1, 0, { ...clone(item), id: makeId("exp") }); })}
          onUp={() => patchData((d) => { if (index > 0) [d.experience[index - 1], d.experience[index]] = [d.experience[index], d.experience[index - 1]]; })}
          onDown={() => patchData((d) => { if (index < d.experience.length - 1) [d.experience[index + 1], d.experience[index]] = [d.experience[index], d.experience[index + 1]]; })}
        >
          <Field label="Role" value={t(item.role, language)} onChange={(value) => patchData((d) => updateLocalized(d.experience[index].role, value))} />
          <Field label="Company" value={item.company} onChange={(value) => patchData((d) => { d.experience[index].company = value; })} />
          <Field label="City" value={t(item.city, language)} onChange={(value) => patchData((d) => updateLocalized(d.experience[index].city, value))} />
          <Field label="Date" value={t(item.date, language)} onChange={(value) => patchData((d) => updateLocalized(d.experience[index].date, value))} />
          <Field label="Department" value={t(item.department, language)} onChange={(value) => patchData((d) => updateLocalized(d.experience[index].department || (d.experience[index].department = emptyLocalized()), value))} />
          <Field label="Project" value={t(item.project, language)} onChange={(value) => patchData((d) => updateLocalized(d.experience[index].project || (d.experience[index].project = emptyLocalized()), value))} />
          <BulletsEditor bullets={item.bullets} language={language} onChange={(bulletIndex, value) => patchData((d) => updateLocalized(d.experience[index].bullets[bulletIndex], value))} onAdd={() => patchData((d) => d.experience[index].bullets.push(emptyLocalized()))} onDelete={(bulletIndex) => patchData((d) => d.experience[index].bullets.splice(bulletIndex, 1))} />
        </EntryCard>
      ))}
    </Panel>
  );
}

function EducationEditor({ data, patchData, language, updateLocalized }: EditorProps) {
  function addEducation() {
    patchData((d) => {
      d.education.unshift({
        id: makeId("edu"),
        date: emptyLocalized(),
        institution: { en: "New Institution", de: "Neue Institution" },
        degree: emptyLocalized(),
        bullets: [{ en: "Coursework or achievement", de: "Kurse oder Leistung" }]
      });
    });
  }

  return (
    <Panel title={t(data.settings.sections.education.title, language) || labels[language].education} actions={<Button onClick={addEducation} intent="primary">Add</Button>}>
      {data.education.map((item: Education, index: number) => (
        <EntryCard
          key={item.id}
          title={t(item.institution, language)}
          subtitle={`${t(item.degree, language)} · ${t(item.date, language)}`}
          onDelete={() => patchData((d) => { d.education.splice(index, 1); })}
          onClone={() => patchData((d) => { d.education.splice(index + 1, 0, { ...clone(item), id: makeId("edu") }); })}
          onUp={() => patchData((d) => { if (index > 0) [d.education[index - 1], d.education[index]] = [d.education[index], d.education[index - 1]]; })}
          onDown={() => patchData((d) => { if (index < d.education.length - 1) [d.education[index + 1], d.education[index]] = [d.education[index], d.education[index + 1]]; })}
        >
          <Field label="Institution" value={t(item.institution, language)} onChange={(value) => patchData((d) => updateLocalized(d.education[index].institution, value))} />
          <Field label="Degree" value={t(item.degree, language)} onChange={(value) => patchData((d) => updateLocalized(d.education[index].degree, value))} />
          <Field label="Date" value={t(item.date, language)} onChange={(value) => patchData((d) => updateLocalized(d.education[index].date, value))} />
          <BulletsEditor bullets={item.bullets} language={language} onChange={(bulletIndex, value) => patchData((d) => updateLocalized(d.education[index].bullets[bulletIndex], value))} onAdd={() => patchData((d) => d.education[index].bullets.push(emptyLocalized()))} onDelete={(bulletIndex) => patchData((d) => d.education[index].bullets.splice(bulletIndex, 1))} />
        </EntryCard>
      ))}
    </Panel>
  );
}

function SkillsEditor({ data, patchData, language, updateLocalized }: EditorProps) {
  function addSkill() {
    patchData((d) => d.skills.push({ id: makeId("skill"), label: { en: "New Skill", de: "Neue Fähigkeit" }, value: emptyLocalized() }));
  }

  return (
    <Panel title={t(data.settings.sections.skills.title, language) || labels[language].skills} actions={<Button onClick={addSkill} intent="primary">Add</Button>}>
      {data.skills.map((skill: SkillGroup, index: number) => (
        <EntryCard
          key={skill.id}
          title={t(skill.label, language)}
          subtitle={t(skill.value, language)}
          onDelete={() => patchData((d) => { d.skills.splice(index, 1); })}
          onClone={() => patchData((d) => { d.skills.splice(index + 1, 0, { ...clone(skill), id: makeId("skill") }); })}
          onUp={() => patchData((d) => { if (index > 0) [d.skills[index - 1], d.skills[index]] = [d.skills[index], d.skills[index - 1]]; })}
          onDown={() => patchData((d) => { if (index < d.skills.length - 1) [d.skills[index + 1], d.skills[index]] = [d.skills[index], d.skills[index + 1]]; })}
        >
          <Field label="Category" value={t(skill.label, language)} onChange={(value) => patchData((d) => updateLocalized(d.skills[index].label, value))} />
          <Field label="Skill text" textarea value={t(skill.value, language)} onChange={(value) => patchData((d) => updateLocalized(d.skills[index].value, value))} />
        </EntryCard>
      ))}
      <Field label={`${t(data.settings.sections.languages.title, language) || labels[language].languages} (${language})`} value={t(data.languages, language)} onChange={(value) => patchData((d) => updateLocalized(d.languages, value))} />
    </Panel>
  );
}

function SettingsEditor({ data, patchData, onReset, onExportJson, onImportClick }: { data: CvData; patchData: (mutator: (draft: CvData) => void) => void; onReset: () => void; onExportJson: () => void; onImportClick: () => void }) {
  return (
    <Panel title="Settings & Backups">
      <Field label="Footer name" value={data.settings.footerName} onChange={(value) => patchData((d) => { d.settings.footerName = value; })} />
      <Field label="Template name" value={data.settings.templateName} onChange={(value) => patchData((d) => { d.settings.templateName = value; })} />
      <ToggleField label="Show today's date on CV" checked={data.settings.showToday} onChange={(checked) => patchData((d) => { d.settings.showToday = checked; })} />
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Button onClick={onExportJson}>Export JSON</Button>
        <Button onClick={onImportClick}>Import JSON</Button>
        <Button onClick={onReset} intent="danger">Reset Base</Button>
      </div>
      <div className="rounded-2xl bg-blue-500/10 p-3 text-xs leading-5 text-blue-100">
        This version uses a flexible model. Contact items, section titles, custom sections, bullets, and language text are all editable and optional. Use Export JSON as a backup before major edits.
      </div>
    </Panel>
  );
}

function EntryCard({ title, subtitle, children, onDelete, onClone, onUp, onDown }: { title: string; subtitle?: string; children: React.ReactNode; onDelete: () => void; onClone: () => void; onUp: () => void; onDown: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-3">
      <div className="flex items-start justify-between gap-3">
        <button onClick={() => setOpen(!open)} className="min-w-0 flex-1 text-left">
          <div className="truncate font-bold text-white">{title || "Untitled"}</div>
          {subtitle ? <div className="mt-1 truncate text-xs text-slate-400">{subtitle}</div> : null}
        </button>
        <div className="flex shrink-0 flex-wrap justify-end gap-1">
          <TinyButton onClick={onUp}>↑</TinyButton>
          <TinyButton onClick={onDown}>↓</TinyButton>
          <TinyButton onClick={onClone}>Clone</TinyButton>
          <TinyButton onClick={onDelete} danger>Delete</TinyButton>
        </div>
      </div>
      {open ? <div className="mt-4 space-y-3 border-t border-white/10 pt-4">{children}</div> : null}
    </div>
  );
}

function TinyButton({ children, onClick, danger = false }: { children: React.ReactNode; onClick: () => void; danger?: boolean }) {
  return <button onClick={onClick} className={`rounded-xl px-2 py-1 text-xs font-bold ${danger ? "bg-rose-500/20 text-rose-100 hover:bg-rose-500/30" : "bg-white/10 text-slate-100 hover:bg-white/15"}`}>{children}</button>;
}

function BulletsEditor({ bullets, language, onChange, onAdd, onDelete }: { bullets: LocalizedText[]; language: Language; onChange: (index: number, value: string) => void; onAdd: () => void; onDelete: (index: number) => void }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wide text-slate-300">Bullets</span>
        <TinyButton onClick={onAdd}>Add bullet</TinyButton>
      </div>
      {bullets.map((bullet, index) => (
        <div key={index} className="flex gap-2">
          <textarea value={t(bullet, language)} onChange={(e) => onChange(index, e.target.value)} rows={2} className="focus-ring w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none" />
          <button onClick={() => onDelete(index)} className="rounded-2xl bg-rose-500/20 px-3 text-xs font-bold text-rose-100 hover:bg-rose-500/30">X</button>
        </div>
      ))}
    </div>
  );
}
