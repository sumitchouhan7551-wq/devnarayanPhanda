import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { MessageCircle, X, Send, ArrowRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { aartiSchedule, type Bi } from '../data';
import { useUpcomingEvents } from '../useEvents';
import { useLang, type Lang } from '../i18n';

type Action = { label: Bi; id?: string; href?: string };
type Reply = { text: string; actions?: Action[] };
type Msg = { from: 'bot' | 'user'; text: string; actions?: Action[]; lang: Lang };
type Ev = { title: Bi; place: Bi; date: string };

const MAPS = 'https://maps.app.goo.gl/j3Fm6bqbEneb9dia7';
const PHONE = '+91 93998 63108';

const pick = (lang: Lang, hi: string, en: string) => (lang === 'hi' ? hi : en);

function nextEvent(events: Ev[]) {
  const now = Date.now();
  return events
    .map((e) => ({ ...e, ts: new Date(e.date).getTime() }))
    .filter((e) => e.ts > now)
    .sort((a, b) => a.ts - b.ts)[0];
}

type Intent = { keys: string[]; weight?: number; answer: (lang: Lang, events: Ev[]) => Reply };

const intents: Intent[] = [
  {
    keys: ['दर्शन', 'खुला', 'बंद', 'समय', 'darshan', 'timing', 'timings', 'time', 'open', 'hours', 'samay'],
    answer: (l) => ({
      text: pick(
        l,
        'दर्शन समय: प्रातः 6:00 बजे से रात्रि 10:00 बजे तक, सभी दिन खुला रहता है। 🙏',
        'Darshan timings: 6:00 AM to 10:00 PM, open all days. 🙏',
      ),
    }),
  },
  {
    keys: ['आरती', 'आरति', 'aarti', 'arti', 'समय', 'time', 'timing', 'timings'],
    answer: (l) => ({
      text:
        pick(l, 'आरती का समय:\n', 'Aarti timings:\n') +
        aartiSchedule.map((a) => `• ${a.name[l]}: ${a.time[l]}`).join('\n'),
      actions: [{ label: { hi: 'आरती पढ़ें', en: 'Read the aarti' }, id: 'aarti' }],
    }),
  },
  {
    keys: ['आरती', 'aarti', 'पाठ', 'पढ़ें', 'lyrics', 'text', 'words', 'read'],
    answer: (l) => ({
      text: pick(
        l,
        'श्री देवनारायण जी की पूरी आरती "आरती" पेज पर उपलब्ध है।',
        'The full Aarti of Shri Devnarayan Ji is available on the Aarti page.',
      ),
      actions: [{ label: { hi: 'आरती खोलें', en: 'Open Aarti' }, id: 'aarti' }],
    }),
  },
  {
    keys: ['पता', 'कहाँ', 'कहां', 'स्थान', 'रास्ता', 'पहुंच', 'पहुँच', 'मैप', 'नक्शा', 'location', 'address', 'map', 'where', 'directions', 'reach', 'pata', 'kahan'],
    answer: (l) => ({
      text: pick(
        l,
        'देवनारायण मंदिर, हरि हर नगर, फंदा कला, भोपाल (म.प्र.)।',
        'Devnarayan Temple, Hari Har Nagar, Phanda Kala, Bhopal (M.P.).',
      ),
      actions: [
        { label: { hi: 'Google Maps खोलें', en: 'Open Google Maps' }, href: MAPS },
        { label: { hi: 'स्थान पेज', en: 'Location page' }, id: 'location' },
      ],
    }),
  },
  {
    keys: ['फोन', 'नंबर', 'संपर्क', 'ईमेल', 'व्हाट्सएप', 'contact', 'phone', 'call', 'email', 'whatsapp', 'number', 'mobile'],
    answer: (l) => ({
      text: pick(
        l,
        `फोन: ${PHONE}, +91 79744 67551\nईमेल और WhatsApp ग्रुप का लिंक "संपर्क" पेज पर है।`,
        `Phone: ${PHONE}, +91 79744 67551\nThe email and WhatsApp group link are on the Contact page.`,
      ),
      actions: [
        { label: { hi: 'अभी कॉल करें', en: 'Call now' }, href: 'tel:+919399863108' },
        { label: { hi: 'संपर्क पेज', en: 'Contact page' }, id: 'contact' },
      ],
    }),
  },
  {
    keys: ['आगामी', 'अगला', 'अगले', 'upcoming', 'next', 'countdown', 'आयोजन', 'कार्यक्रम', 'महोत्सव', 'event', 'events', 'festival'],
    answer: (l, events) => {
      const e = nextEvent(events);
      if (!e) {
        return {
          text: pick(
            l,
            'अभी कोई आगामी आयोजन घोषित नहीं है। नई जानकारी के लिए WhatsApp ग्रुप से जुड़ें।',
            'No upcoming event has been announced yet. Join the WhatsApp group for updates.',
          ),
          actions: [{ label: { hi: 'संपर्क पेज', en: 'Contact page' }, id: 'contact' }],
        };
      }
      const date = new Date(e.date).toLocaleDateString(l === 'hi' ? 'hi-IN' : 'en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
      return {
        text: pick(l, `आगामी आयोजन: ${e.title.hi}\n📅 ${date}\n📍 ${e.place.hi}`, `Upcoming event: ${e.title.en}\n📅 ${date}\n📍 ${e.place.en}`),
        actions: [{ label: { hi: 'काउंटडाउन देखें', en: 'See countdown' }, id: 'highlights' }],
      };
    },
  },
  {
    keys: ['आयोजन', 'कार्यक्रम', 'महोत्सव', 'कथा', 'प्राण', 'event', 'events', 'katha', 'festival', 'mahotsav'],
    answer: (l) => ({
      text: pick(
        l,
        '1) श्री देव नारायण प्राण प्रतिष्ठा एवं कथा महोत्सव: 28 अप्रैल से 4 मई 2025।\n2) श्री राम स्थापना दिवस महोत्सव: 31 दिसंबर 2025, सप्तदिवसीय देवनारायण कथा और 11000 राम नाम जाप।',
        '1) Shri Dev Narayan Pran Pratishtha & Katha Mahotsav: 28 April to 4 May 2025.\n2) Shri Ram Sthapana Diwas Mahotsav: 31 December 2025, with a seven-day Devnarayan Katha and 11,000 Ram Naam chants.',
      ),
      actions: [{ label: { hi: 'आयोजन देखें', en: 'See events' }, id: 'events' }],
    }),
  },
  {
    keys: ['निर्माण', 'बनवाया', 'किसने', 'समिति', 'built', 'build', 'founded', 'construction', 'committee'],
    answer: (l) => ({
      text: pick(
        l,
        'मंदिर का निर्माण श्री राजमल सिंह चौहान एवं परिवार (बाखुल वाले) ने कराया, जिसमें सागर सिंह चौहान की मुख्य भूमिका रही।',
        'The temple was built by Shri Rajmal Singh Chouhan and family (Bakhul wale), with Sagar Singh Chouhan playing the main role.',
      ),
      actions: [{ label: { hi: 'मंदिर पेज', en: 'Temple page' }, id: 'temple' }],
    }),
  },
  {
    keys: ['इतिहास', 'जन्म', 'कहानी', 'गाथा', 'history', 'born', 'story', 'legend'],
    answer: (l) => ({
      text: pick(
        l,
        'भगवान देवनारायण के इतिहास के लिए "इतिहास" पेज और मंदिर के इतिहास के लिए "मंदिर" पेज देखें।',
        "See the History page for Bhagwan Devnarayan's story and the Temple page for the temple's history.",
      ),
      actions: [
        { label: { hi: 'देवनारायण इतिहास', en: 'Devnarayan history' }, id: 'history' },
        { label: { hi: 'मंदिर इतिहास', en: 'Temple history' }, id: 'temple' },
      ],
    }),
  },
  {
    keys: ['देवनारायण', 'भगवान', 'कौन', 'लीला', 'devnarayan', 'bhagwan', 'god', 'deity', 'who'],
    answer: (l) => ({
      text: pick(
        l,
        'देवनारायण भगवान राजस्थान और मध्य प्रदेश में पूजे जाने वाले लोक देवता हैं, जिन्हें भगवान विष्णु का अवतार माना जाता है।',
        'Devnarayan Bhagwan is a folk deity worshipped in Rajasthan and Madhya Pradesh, regarded as an avatar of Lord Vishnu.',
      ),
      actions: [{ label: { hi: 'परिचय पेज', en: 'About page' }, id: 'about' }],
    }),
  },
  {
    keys: ['पंचांग', 'तिथि', 'नक्षत्र', 'पक्ष', 'panchang', 'tithi', 'nakshatra', 'paksha', 'today', 'आज'],
    answer: (l) => ({
      text: pick(
        l,
        'आज की तिथि, पक्ष, वार और नक्षत्र "पंचांग" पेज पर देखें।',
        "See today's tithi, paksha, vaar and nakshatra on the Panchang page.",
      ),
      actions: [{ label: { hi: 'पंचांग देखें', en: 'View Panchang' }, id: 'panchang' }],
    }),
  },
  {
    keys: ['प्रवेश', 'शुल्क', 'फीस', 'पोशाक', 'फोटो', 'फोटोग्राफी', 'fee', 'ticket', 'dress', 'photo', 'photography', 'entry', 'free'],
    answer: (l) => ({
      text: pick(
        l,
        'प्रवेश निःशुल्क है। सभ्य व पारंपरिक वस्त्र अपेक्षित हैं। फोटोग्राफी अनुमति के साथ।',
        'Entry is free. Modest, traditional clothing is expected. Photography is allowed with permission.',
      ),
    }),
  },
  {
    keys: ['जय', 'नमस्ते', 'हेलो', 'प्रणाम', 'namaste', 'hello', 'hi', 'hey', 'pranam'],
    weight: 0.5,
    answer: (l) => ({
      text: pick(l, 'जय देवनारायण भगवान की! 🙏 मैं आपकी कैसे सहायता कर सकता हूँ?', 'Jai Devnarayan Bhagwan Ki! 🙏 How can I help you?'),
    }),
  },
];

const isDevanagari = (s: string) => /[\u0900-\u097F]/.test(s);

function score(q: string, tokens: string[], keys: string[]) {
  let s = 0;
  for (const k of keys) {
    if (isDevanagari(k) || k.includes(' ')) {
      if (q.includes(k)) s++;
    } else if (tokens.some((t) => t === k || (k.length >= 4 && t.startsWith(k)))) {
      s++;
    }
  }
  return s;
}

function getReply(input: string, lang: Lang, events: Ev[]): Reply {
  const q = input.toLowerCase();
  const tokens = q.split(/[^\p{L}\p{N}]+/u).filter(Boolean);

  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of intents) {
    const s = score(q, tokens, intent.keys) * (intent.weight ?? 1);
    if (s > bestScore) {
      best = intent;
      bestScore = s;
    }
  }

  if (best) return best.answer(lang, events);
  return {
    text: pick(
      lang,
      `क्षमा करें, मुझे इसका उत्तर नहीं पता। आप दर्शन समय, आरती, आयोजन, पता या संपर्क के बारे में पूछ सकते हैं, या सीधे फोन करें: ${PHONE}।`,
      `Sorry, I don't know the answer to that. You can ask about darshan timings, aarti, events, location or contact, or call directly: ${PHONE}.`,
    ),
  };
}

// chatbot action ids -> page routes
const routes: Record<string, string> = {
  aarti: '/aarti',
  location: '/location',
  contact: '/contact',
  temple: '/temple',
  history: '/history',
  about: '/about',
  events: '/events',
  panchang: '/panchang',
  highlights: '/',
};

export function Chatbot() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const events = useUpcomingEvents();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, open]);

  const quick = [
    t('दर्शन समय', 'Darshan time'),
    t('आरती', 'Aarti'),
    t('आगामी आयोजन', 'Upcoming event'),
    t('मंदिर का पता', 'Location'),
    t('संपर्क', 'Contact'),
  ];

  const send = (value: string) => {
    const v = value.trim();
    if (!v) return;
    // reply in the language the person typed in; fall back to the site language
    const replyLang: Lang = isDevanagari(v) ? 'hi' : /[a-z]/i.test(v) ? 'en' : lang;
    const r = getReply(v, replyLang, events);
    setMsgs((m) => [
      ...m,
      { from: 'user', text: v, lang: replyLang },
      { from: 'bot', text: r.text, actions: r.actions, lang: replyLang },
    ]);
    setText('');
  };

  const goTo = (id: string) => {
    setOpen(false);
    navigate(routes[id] ?? '/');
  };

  const actionClass =
    'inline-flex items-center gap-1 text-xs font-medium bg-orange-100 text-orange-700 hover:bg-orange-200 px-3 py-1.5 rounded-full';

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[30rem] max-h-[75vh]"
          >
            <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-4 py-3 flex items-center justify-between">
              <span className="font-bold">{t('देव दरबार सहायक 🙏', 'Dev Darbar Assistant 🙏')}</span>
              <button type="button" onClick={() => setOpen(false)} aria-label={t('चैट बंद करें', 'Close chat')}>
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-orange-50">
              {/* greeting follows the site language */}
              <div className="flex justify-start">
                <div className="max-w-[85%] px-3 py-2 rounded-2xl text-sm bg-white text-gray-800 shadow rounded-bl-sm">
                  {t('जय देवनारायण भगवान की! 🙏 आप क्या जानना चाहते हैं?', 'Jai Devnarayan Bhagwan Ki! 🙏 What would you like to know?')}
                </div>
              </div>

              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm whitespace-pre-line break-words ${
                      m.from === 'user'
                        ? 'bg-orange-600 text-white rounded-br-sm'
                        : 'bg-white text-gray-800 shadow rounded-bl-sm'
                    }`}
                  >
                    {m.text}
                    {m.actions && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {m.actions.map((a, j) =>
                          a.href ? (
                            <a
                              key={j}
                              href={a.href}
                              target={a.href.startsWith('http') ? '_blank' : undefined}
                              rel="noopener noreferrer"
                              className={actionClass}
                            >
                              {a.label[m.lang]} <ExternalLink size={12} />
                            </a>
                          ) : (
                            <button key={j} type="button" onClick={() => a.id && goTo(a.id)} className={actionClass}>
                              {a.label[m.lang]} <ArrowRight size={12} />
                            </button>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="px-3 pt-2 flex flex-wrap gap-2 border-t">
              {quick.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="text-xs bg-orange-100 text-orange-700 hover:bg-orange-200 px-3 py-1 rounded-full"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(text);
              }}
              className="p-3 flex gap-2"
            >
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t('अपना प्रश्न लिखें...', 'Type your question...')}
                className="flex-1 border rounded-full px-4 py-2 text-sm outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                aria-label={t('भेजें', 'Send')}
                className="bg-orange-600 hover:bg-orange-700 text-white rounded-full w-10 h-10 flex items-center justify-center"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? t('चैट बंद करें', 'Close chat') : t('चैट खोलें', 'Open chat')}
        className="ml-auto flex w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-xl items-center justify-center hover:scale-105 transition-transform"
      >
        {open ? <X size={26} /> : <MessageCircle size={26} />}
      </button>
    </div>
  );
}
