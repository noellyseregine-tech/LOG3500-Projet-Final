import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);

const TRANSLATIONS = {
  fr: {
    nav_accueil: 'Accueil',
    nav_equipe: 'Équipe',
    nav_projets: 'Projets',
    nav_contact: 'Contact',
    theme_toggle: 'Basculer le thème',
    lang_toggle: 'English'
  },
  en: {
    nav_accueil: 'Home',
    nav_equipe: 'Team',
    nav_projets: 'Projects',
    nav_contact: 'Contact',
    theme_toggle: 'Toggle theme',
    lang_toggle: 'Français'
  }
};

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'fr');

  useEffect(() => {
    document.body.classList.remove('theme-light', 'theme-dark');
    document.body.classList.add(theme === 'dark' ? 'theme-dark' : 'theme-light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('language', language);
  }, [language]);

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  const toggleLanguage = () => setLanguage((current) => (current === 'fr' ? 'en' : 'fr'));
  const t = useMemo(() => (key) => TRANSLATIONS[language][key] ?? key, [language]);

  const value = useMemo(
    () => ({ theme, language, toggleTheme, toggleLanguage, t }),
    [theme, language, t]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp doit être utilisé à l'intérieur de <AppProvider>");
  return ctx;
}
