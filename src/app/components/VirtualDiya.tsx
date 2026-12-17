import { useEffect, useState } from 'react';
import { doc, increment, onSnapshot, setDoc } from 'firebase/firestore';
import { motion, useReducedMotion } from 'motion/react';
import { Bell, Flower2 } from 'lucide-react';
import { db } from '../firebase';
import { useLang } from '../i18n';

const KEY = 'lastDiyaDay';

// Date in India time, e.g. "2026-12-17", so the count resets at midnight IST
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

const readLast = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

function ringBell() {
  const ctx = new AudioContext();
  const now = ctx.currentTime;

  // Temple bell harmonic ratios (gives a realistic metallic ring)
  const partials = [
    { freq: 520, gain: 0.32, decay: 3.5 },
    { freq: 1040, gain: 0.22, decay: 2.8 },
    { freq: 1420, gain: 0.14, decay: 2.2 },
    { freq: 2110, gain: 0.09, decay: 1.6 },
    { freq: 2980, gain: 0.05, decay: 1.1 },
  ];

  partials.forEach(({ freq, gain: peak, decay }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Quick strike attack, smooth long tail
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + decay + 0.05);
  });

  setTimeout(() => ctx.close(), 3800);
}

export function VirtualDiya() {
  const { t } = useLang();
  const still = useReducedMotion();
  const [day, setDay] = useState(today);
  const [count, setCount] = useState(0);
  const [lit, setLit] = useState(() => readLast() === today());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [shower, setShower] = useState(0);

  // Move to the new day if the page stays open past midnight
  useEffect(() => {
    const id = setInterval(() => setDay(today()), 60000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setLit(readLast() === day);
    setCount(0);
    return onSnapshot(
      doc(db, 'diyas', day),
      (s) => setCount(s.data()?.count ?? 0),
      () => {},
    );
  }, [day]);

  const light = async () => {
    if (lit || busy) return;
    setBusy(true);
    setError(false);
    try {
      await setDoc(doc(db, 'diyas', day), { count: increment(1) }, { merge: true });
      setLit(true);
      try {
        localStorage.setItem(KEY, day);
      } catch {
        /* storage blocked: ignore */
      }
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  const round =
    'flex flex-col items-center gap-1 text-sm text-amber-100 rounded-xl p-3 focus-visible:outline-2 focus-visible:outline-amber-300';

  return (
    <section id="diya" className="relative overflow-hidden py-14 text-center text-white bg-[#3b0d0c]">
      {shower > 0 && (
        <div key={shower} aria-hidden="true" className="pointer-events-none absolute inset-0">
          {Array.from({ length: 18 }, (_, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl"
              style={{ left: `${(i * 37) % 100}%`, top: 0 }}
              initial={{ y: -40, opacity: 1 }}
              animate={{ y: still ? 40 : 380, opacity: 0, rotate: still ? 0 : 180 }}
              transition={{ duration: 2.2, delay: (i % 6) * 0.12 }}
            >
              {i % 2 ? '🌼' : '🌺'}
            </motion.span>
          ))}
        </div>
      )}

      <h2 className="text-3xl md:text-4xl font-bold mb-8">{t('दीप अर्पण', 'Offer a diya')}</h2>

      <svg viewBox="0 0 160 140" className="w-44 mx-auto" aria-hidden="true">
        {lit && (
          <motion.path
            d="M80 14C100 42 100 68 80 76C60 68 60 42 80 14Z"
            fill="#ffb627"
            style={{ originY: 1 }}
            animate={still ? {} : { scaleY: [1, 1.12, 0.95, 1], skewX: [0, 3, -3, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
        )}
        <path d="M80 70v14" stroke="#f5e6c8" strokeWidth="4" />
        <path d="M14 84H146C136 118 112 132 80 132S24 118 14 84Z" fill="#b4532a" />
        <ellipse cx="80" cy="84" rx="66" ry="8" fill="#e07a3f" />
      </svg>

      <button
        type="button"
        onClick={light}
        disabled={lit || busy}
        className="mt-6 bg-amber-400 text-[#3b0d0c] font-bold px-8 py-3 rounded-full disabled:opacity-70"
      >
        {lit ? t('आपका दीप जल रहा है', 'Your diya is lit') : t('दीप जलाएँ', 'Light the diya')}
      </button>

      <p className="mt-4 text-lg" aria-live="polite">
        {t(`आज ${count.toLocaleString('en-IN')} दीप जले`, `Diyas lit today: ${count.toLocaleString('en-IN')}`)}
      </p>
      {error && (
        <p className="mt-2 text-sm text-amber-200">
          {t('दीप नहीं जला। इंटरनेट जाँचकर दोबारा कोशिश करें।', 'Could not light the diya. Check your internet and try again.')}
        </p>
      )}

      <div className="mt-6 flex justify-center gap-6">
        <button type="button" onClick={ringBell} className={round}>
          <Bell size={28} /> {t('घंटी बजाएँ', 'Ring the bell')}
        </button>
        <button type="button" onClick={() => setShower((n) => n + 1)} className={round}>
          <Flower2 size={28} /> {t('फूल चढ़ाएँ', 'Offer flowers')}
        </button>
      </div>
    </section>
  );
}
