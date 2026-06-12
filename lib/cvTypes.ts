export type Language = "en" | "de";

export type LocalizedText = {
  en: string;
  de: string;
};

export type ContactIconType = "location" | "email" | "phone" | "linkedin" | "github" | "scholar" | "website" | "custom";

export type ContactItem = {
  id: string;
  type: ContactIconType;
  label: LocalizedText;
  value: LocalizedText;
  url: string;
  enabled: boolean;
};

export type SectionControl = {
  enabled: boolean;
  title: LocalizedText;
};

export type PersonalInfo = {
  name: string;
  contacts: ContactItem[];
};

export type Experience = {
  id: string;
  city: LocalizedText;
  date: LocalizedText;
  role: LocalizedText;
  company: string;
  department?: LocalizedText;
  project?: LocalizedText;
  bullets: LocalizedText[];
};

export type Education = {
  id: string;
  date: LocalizedText;
  institution: LocalizedText;
  degree: LocalizedText;
  bullets: LocalizedText[];
};

export type SkillGroup = {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
};

export type CustomSection = {
  id: string;
  enabled: boolean;
  title: LocalizedText;
  body: LocalizedText;
  bullets: LocalizedText[];
};

export type CvData = {
  personal: PersonalInfo;
  objective: LocalizedText;
  experience: Experience[];
  education: Education[];
  skills: SkillGroup[];
  languages: LocalizedText;
  customSections: CustomSection[];
  settings: {
    footerName: string;
    showToday: boolean;
    templateName: string;
    sections: {
      objective: SectionControl;
      experience: SectionControl;
      education: SectionControl;
      skills: SectionControl;
      languages: SectionControl;
    };
  };
};
