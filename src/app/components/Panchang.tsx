import { useEffect, useState } from 'react';
import { useLang } from '../i18n';

const TITHI = [
  ['प्रतिपदा', 'Pratipada'], ['द्वितीया', 'Dwitiya'], ['तृतीया', 'Tritiya'], ['चतुर्थी', 'Chaturthi'],
  ['पंचमी', 'Panchami'], ['षष्ठी', 'Shashthi'], ['सप्तमी', 'Saptami'], ['अष्टमी', 'Ashtami'],
  ['नवमी', 'Navami'], ['दशमी', 'Dashami'], ['एकादशी', 'Ekadashi'], ['द्वादशी', 'Dwadashi'],
  ['त्रयोदशी', 'Trayodashi'], ['चतुर्दशी', 'Chaturdashi'],
];

const NAKSHATRA = [
  ['अश्विनी', 'Ashwini'], ['भरणी', 'Bharani'], ['कृत्तिका', 'Krittika'], ['रोहिणी', 'Rohini'],
  ['मृगशिरा', 'Mrigashira'], ['आर्द्रा', 'Ardra'], ['पुनर्वसु', 'Punarvasu'], ['पुष्य', 'Pushya'],
  ['आश्लेषा', 'Ashlesha'], ['मघा', 'Magha'], ['पूर्वाफाल्गुनी', 'Purva Phalguni'],
  ['उत्तराफाल्गुनी', 'Uttara Phalguni'], ['हस्त', 'Hasta'], ['चित्रा', 'Chitra'], ['स्वाती', 'Swati'],
  ['विशाखा', 'Vishakha'], ['अनुराधा', 'Anuradha'], ['ज्येष्ठा', 'Jyeshtha'], ['मूल', 'Mula'],
  ['पूर्वाषाढ़ा', 'Purva Ashadha'], ['उत्तराषाढ़ा', 'Uttara Ashadha'], ['श्रवण', 'Shravana'],
  ['धनिष्ठा', 'Dhanishta'], ['शतभिषा', 'Shatabhisha'], ['पूर्वभाद्रपद', 'Purva Bhadrapada'],
  ['उत्तरभाद्रपद', 'Uttara Bhadrapada'], ['रेवती', 'Revati'],
];

const VAAR = [
  ['रविवार', 'Sunday'], ['सोमवार', 'Monday'], ['मंगलवार', 'Tuesday'], ['बुधवार', 'Wednesday'],
  ['गुरुवार', 'Thursday'], ['शुक्रवार', 'Friday'], ['शनिवार', 'Saturday'],
];

const rad = (d: number) => (d * Math.PI) / 180;
const norm = (d: number) => ((d % 360) + 360) % 360;

function compute(date: Date) {
  const jd = date.getTime() / 864e5 + 2440587.5;
  const T = (jd - 2451545) / 36525;

  // Sun (low-precision)
  const Ms = 357.52911 + 35999.05029 * T;
  const sun = norm(
    280.46646 + 36000.76983 * T + 1.914602 * Math.sin(rad(Ms)) + 0.019993 * Math.sin(rad(2 * Ms)),
  );

  // Moon (main periodic terms)
  const L = 218.3164477 + 481267.88123421 * T;
  const D = 297.8501921 + 445267.1114034 * T;
  const M = 357.5291092 + 35999.0502909 * T;
  const Mp = 134.9633964 + 477198.8675055 * T;
  const F = 93.272095 + 483202.0175233 * T;
  const moon = norm(
    L +
      6.289 * Math.sin(rad(Mp)) +
      1.274 * Math.sin(rad(2 * D - Mp)) +
      0.658 * Math.sin(rad(2 * D)) +
      0.214 * Math.sin(rad(2 * Mp)) -
      0.186 * Math.sin(rad(M)) -
      0.114 * Math.sin(rad(2 * F)),
  );

  const n = Math.floor(norm(moon - sun) / 12); // 0..29
  const ayanamsa = 23.857 + 0.01397 * (T * 100); // Lahiri, approximate
  const nak = Math.floor(norm(moon - ayanamsa) / (360 / 27));
  return { n, nak };
}

export function Panchang() {
  const { t, lang } = useLang();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  const { n, nak } = compute(now);
  const shukla = n < 15;
  const idx = n % 15;
  const tithi =
    idx === 14 ? (shukla ? ['पूर्णिमा', 'Purnima'] : ['अमावस्या', 'Amavasya']) : TITHI[idx];
  const i = lang === 'hi' ? 0 : 1;

  const dateStr = now.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const rows: [string, string][] = [
    [t('तिथि', 'Tithi'), tithi[i]],
    [t('पक्ष', 'Paksha'), shukla ? t('शुक्ल पक्ष', 'Shukla (waxing)') : t('कृष्ण पक्ष', 'Krishna (waning)')],
    [t('वार', 'Vaar'), VAAR[now.getDay()][i]],
    [t('नक्षत्र', 'Nakshatra'), NAKSHATRA[nak][i]],
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border-t-4 border-orange-500">
      <p className="text-sm uppercase tracking-wide text-orange-600">{t('आज का पंचांग', "Today's Panchang")}</p>
      <h3 className="text-xl font-bold text-gray-800 mb-4">{dateStr}</h3>

      <dl className="grid grid-cols-2 gap-3">
        {rows.map(([k, v]) => (
          <div key={k} className="bg-orange-50 rounded-xl p-3">
            <dt className="text-xs text-gray-500">{k}</dt>
            <dd className="text-lg font-bold text-orange-700">{v}</dd>
          </div>
        ))}
      </dl>

      <p className="text-xs text-gray-400 mt-3">
        {t(
          '* गणना अनुमानित है। पर्व-त्योहार की निश्चित तिथि के लिए प्रकाशित पंचांग देखें।',
          '* Calculated approximately. For exact festival dates, refer to a published Panchang.',
        )}
      </p>
    </div>
  );
}
