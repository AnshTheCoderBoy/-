import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "hi" | "mr";

const dict = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.gallery": "Gallery",
    "nav.media": "Media",
    "nav.volunteer": "Volunteer",
    "nav.contact": "Contact",
    "nav.donate": "Donate",
    "hero.line1": "Empowering communities.",
    "hero.line2": "Creating opportunities.",
    "hero.line3": "Building a better future.",
    "hero.cta.donate": "Donate Now",
    "hero.cta.projects": "Explore Projects",
    "hero.cta.volunteer": "Volunteer",
    "hero.scroll": "Scroll to explore",
    "label.registered": "Registered NGO",
    "label.years": "Years of Service",
  },
  hi: {
    "nav.home": "मुख्य पृष्ठ",
    "nav.about": "हमारे बारे में",
    "nav.projects": "परियोजनाएँ",
    "nav.gallery": "गैलरी",
    "nav.media": "मीडिया",
    "nav.volunteer": "स्वयंसेवक",
    "nav.contact": "संपर्क",
    "nav.donate": "दान करें",
    "hero.line1": "समुदायों को सशक्त बनाना।",
    "hero.line2": "अवसरों का निर्माण।",
    "hero.line3": "बेहतर भविष्य की नींव।",
    "hero.cta.donate": "अभी दान करें",
    "hero.cta.projects": "परियोजनाएँ देखें",
    "hero.cta.volunteer": "स्वयंसेवक बनें",
    "hero.scroll": "नीचे देखें",
    "label.registered": "पंजीकृत संस्था",
    "label.years": "सेवा के वर्ष",
  },
  mr: {
    "nav.home": "मुख्यपृष्ठ",
    "nav.about": "आमच्याविषयी",
    "nav.projects": "प्रकल्प",
    "nav.gallery": "छायाचित्रे",
    "nav.media": "प्रसारमाध्यम",
    "nav.volunteer": "स्वयंसेवक",
    "nav.contact": "संपर्क",
    "nav.donate": "देणगी",
    "hero.line1": "समाजाला सशक्त करत आहोत.",
    "hero.line2": "संधी निर्माण करत आहोत.",
    "hero.line3": "उज्ज्वल भविष्य घडवत आहोत.",
    "hero.cta.donate": "देणगी द्या",
    "hero.cta.projects": "प्रकल्प पहा",
    "hero.cta.volunteer": "स्वयंसेवक व्हा",
    "hero.scroll": "खाली स्क्रोल करा",
    "label.registered": "नोंदणीकृत संस्था",
    "label.years": "सेवेची वर्षे",
  },
} as const;

export type TKey = keyof typeof dict.en;

export const languages: { code: Lang; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "hi", label: "हिंदी", short: "HI" },
  { code: "mr", label: "मराठी", short: "MR" },
];

const I18nContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: TKey) => string }>({
  lang: "en",
  setLang: () => {},
  t: (k) => dict.en[k],
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem("jivhala-lang") as Lang | null;
    if (stored && stored in dict) setLangState(stored);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("jivhala-lang", l);
  }, []);

  const t = useCallback((k: TKey) => dict[lang][k] ?? dict.en[k], [lang]);

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
