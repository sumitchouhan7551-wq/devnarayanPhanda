import { createContext, useContext, useState, type ReactNode } from 'react';

export type Lang = 'hi' | 'en';

interface LangContextValue {
  lang: Lang;
  toggle: () => void;
  t: (hi: string, en: string) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('hi');

  const toggle = () => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'));
  const t = (hi: string, en: string) => (lang === 'hi' ? hi : en);

  return (
    <LangContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) {
    throw new Error('useLang must be used within a LangProvider');
  }
  return ctx;
}
