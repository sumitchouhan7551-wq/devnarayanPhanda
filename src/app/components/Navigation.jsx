import { useState, useEffect, useRef } from 'react';
import { Menu, X, Languages, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLang } from '../i18n';
import { useJaapOn } from '../useJaap';
import { useNavigate } from 'react-router';

export function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [openGroup, setOpenGroup] = useState(null);
    const { t, toggle, lang } = useLang();
    const jaapOn = useJaapOn();
    const navigate = useNavigate();
    const menuButtonRef = useRef(null);
    const closeButtonRef = useRef(null);
    const scrollTimerRef = useRef(null);
    const wasOpenRef = useRef(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (isOpen) {
            wasOpenRef.current = true;
            closeButtonRef.current?.focus();
            const onKey = (e) => {
                if (e.key === 'Escape')
                    setIsOpen(false);
            };
            window.addEventListener('keydown', onKey);
            const prevOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            return () => {
                window.removeEventListener('keydown', onKey);
                document.body.style.overflow = prevOverflow;
            };
        }
        else if (wasOpenRef.current) {
            wasOpenRef.current = false;
            menuButtonRef.current?.focus();
        }
    }, [isOpen]);

    useEffect(() => {
        return () => {
            if (scrollTimerRef.current !== null) {
                window.clearTimeout(scrollTimerRef.current);
            }
        };
    }, []);

    const scrollToSection = (id) => {
        setIsOpen(false);
        navigate(id === 'home' ? '/' : `/${id}`);
    };

    const navItems = [
        { id: 'home', icon: '🏠', label: t('होम', 'Home') },
        { id: 'about', icon: '🙏', label: t('परिचय', 'About') },
        {
            id: 'bhakti',
            icon: '🕉️',
            label: t('भक्ति', 'Devotion'),
            children: [
                { id: 'diya', icon: '🪔', label: t('दीप अर्पण', 'Offer a diya') },
                ...(jaapOn ? [{ id: 'jaap', icon: '📿', label: t('108 नाम जाप', '108 Naam Jaap') }] : []),
                // Add upcoming items here, e.g.:
                // { id: 'chalisa', icon: '📖', label: t('चालीसा', 'Chalisa') },
            ],
        },
        { id: 'history', icon: '📜', label: t('इतिहास', 'History') },
        { id: 'temple', icon: '🛕', label: t('मंदिर', 'Temple') },
        { id: 'aarti', icon: '🪔', label: t('आरती', 'Aarti') },
        { id: 'gallery', icon: '🖼️', label: t('गैलरी', 'Gallery') },
        { id: 'festivals', icon: '🗓️', label: t('पर्व', 'Festivals') },
        { id: 'events', icon: '🎉', label: t('आयोजन', 'Events') },
        { id: 'guestbook', icon: '📝', label: t('अतिथि पुस्तिका', 'Guestbook') },
        { id: 'panchang', icon: '🌙', label: t('पंचांग', 'Panchang') },
        { id: 'location', icon: '📍', label: t('स्थान', 'Location') },
        { id: 'contact', icon: '📞', label: t('संपर्क', 'Contact') },
    ];

    return (<>
      <nav aria-label={t('मुख्य नेविगेशन', 'Primary navigation')} className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-gradient-to-b from-black/50 to-transparent'}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <motion.a href="#home" onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
        }} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 text-left">
              <div className="relative flex items-center justify-center shrink-0">
                {/* Rotating sunburst rays in the background */}
         <div
  className={`pointer-events-none absolute w-[900px] h-[900px] md:w-[1800px] md:h-[1800px] lg:w-[2600px] lg:h-[2600px] rounded-full animate-[spin_40s_linear_infinite] ${isScrolled ? 'hidden' : ''}`}
  style={{
    background:
      'repeating-conic-gradient(from 0deg, rgba(255,255,255,0.5) 0deg 2deg, transparent 2deg 15deg)',
    maskImage: 'radial-gradient(circle, black 5%, transparent 75%)',
    WebkitMaskImage: 'radial-gradient(circle, black 5%, transparent 75%)',
  }}
/>
{/* Soft dark-to-white center glow */}
<div
  className={`pointer-events-none absolute w-48 h-48 rounded-full bg-white/25 blur-3xl animate-pulse ${isScrolled ? 'hidden' : ''}`}
/>
                {/* Static Om logo */}
                <div className="relative z-10 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-bold">ॐ</span>
                </div>
              </div>
              <div>
                <p className={`text-xl font-bold ${isScrolled ? 'text-orange-600' : 'text-white'}`}>
                  {t('देव दरबार फंदा', 'Dev Darbar Phanda')}
                </p>
                <p className={`text-sm ${isScrolled ? 'text-orange-500' : 'text-orange-200'}`}>
                  {t('देवनारायण भगवान', 'Devnarayan Bhagwan')}
                </p>
              </div>
            </motion.a>

            <div className="flex items-center gap-2">
              <button type="button" onClick={toggle} aria-label={t('भाषा बदलें', 'Switch language')} className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full border transition-colors ${isScrolled
            ? 'border-orange-500 text-orange-600 hover:bg-orange-50'
            : 'border-white/70 text-white hover:bg-white/20'}`}>
                <Languages size={16}/>
                {lang === 'hi' ? 'English' : 'हिन्दी'}
              </button>

              <button ref={menuButtonRef} type="button" onClick={() => setIsOpen(true)} aria-label={t('मेनू खोलें', 'Open menu')} aria-expanded={isOpen} aria-controls="slide-in-navigation-drawer" className={`p-2 ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
                <Menu size={28}/>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (<>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black/50 z-50"/>
            <motion.aside id="slide-in-navigation-drawer" role="dialog" aria-modal="true" aria-label={t('मेनू', 'Menu')} initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.3 }} className="fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-white z-50 shadow-2xl flex flex-col">
              <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-5 h-20 flex items-center justify-between">
                <span className="text-lg font-bold">{t('मेनू', 'Menu')}</span>
                <button ref={closeButtonRef} type="button" onClick={() => setIsOpen(false)} aria-label={t('मेनू बंद करें', 'Close menu')}>
                  <X size={26}/>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-3">
                {navItems.map((item) => item.children ? (<div key={item.id}>
                      <button type="button" onClick={() => setOpenGroup((g) => (g === item.id ? null : item.id))} aria-expanded={openGroup === item.id} className="flex items-center justify-between w-full text-left px-6 py-3.5 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors">
                        <span className="flex items-center gap-3">
                          <span className="text-xl" aria-hidden="true">{item.icon}</span>
                          {item.label}
                        </span>
                        <ChevronDown size={18} className={`transition-transform duration-200 ${openGroup === item.id ? 'rotate-180' : ''}`}/>
                      </button>

                      <AnimatePresence initial={false}>
                        {openGroup === item.id && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-orange-50/50">
                            {item.children.map((sub) => (<button key={sub.id} type="button" onClick={() => scrollToSection(sub.id)} className="flex items-center gap-3 w-full text-left pl-12 pr-6 py-3 text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-100/60 transition-colors">
                                <span className="text-lg" aria-hidden="true">{sub.icon}</span>
                                {sub.label}
                              </button>))}
                          </motion.div>)}
                      </AnimatePresence>
                    </div>) : (<button key={item.id} type="button" onClick={() => scrollToSection(item.id)} className="flex items-center gap-3 w-full text-left px-6 py-3.5 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors">
                      <span className="text-xl" aria-hidden="true">{item.icon}</span>
                      {item.label}
                    </button>))}
              </div>

              <div className="p-4 border-t text-center text-sm text-orange-600">
                {t('जय देवनारायण भगवान की 🙏', 'Jai Devnarayan Bhagwan Ki 🙏')}
              </div>
            </motion.aside>
          </>)}
      </AnimatePresence>
    </>);
}
