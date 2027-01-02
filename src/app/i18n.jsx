import { createContext, useContext, useState } from 'react';
const LangContext = createContext(null);
export function LangProvider({ children }) {
    const [lang, setLang] = useState('hi');
    const toggle = () => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'));
    const t = (hi, en) => (lang === 'hi' ? hi : en);
    return (<LangContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LangContext.Provider>);
}
export function useLang() {
    const ctx = useContext(LangContext);
    if (!ctx) {
        throw new Error('useLang must be used within a LangProvider');
    }
    return ctx;
}
