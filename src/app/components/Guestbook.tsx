import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { addDoc, collection, onSnapshot, query, serverTimestamp, where } from 'firebase/firestore';
import { db } from '../firebase';
import { useLang } from '../i18n';

type Entry = { id: string; name: string; city?: string; message: string; ts: number };

const COOLDOWN_KEY = 'lastGuestbookPost';
const COOLDOWN_MS = 2 * 60 * 1000;
const MAX_MSG = 200;

const field = 'w-full border rounded-lg px-3 py-2 text-sm';

export function Guestbook() {
  const { t } = useLang();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [trap, setTrap] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [ok, setOk] = useState(false);

  // Only approved messages are readable by the public (enforced by the Firestore rules too)
  useEffect(
    () =>
      onSnapshot(
        query(collection(db, 'guestbook'), where('status', '==', 'approved')),
        (snap) => {
          const list: Entry[] = snap.docs.map((d) => {
            const x = d.data();
            return {
              id: d.id,
              name: x.name,
              city: x.city,
              message: x.message,
              ts: x.createdAt?.toMillis?.() ?? 0,
            };
          });
          list.sort((a, b) => b.ts - a.ts);
          setEntries(list);
        },
        () => {},
      ),
    [],
  );

  const submit = async () => {
    const n = name.trim();
    const m = message.trim();
    if (busy || trap) return;
    if (!n || !m) {
      setMsg(t('कृपया अपना नाम और संदेश लिखें।', 'Please enter your name and a message.'));
      return;
    }
    try {
      const last = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
      if (Date.now() - last < COOLDOWN_MS) {
        setMsg(t('कृपया कुछ मिनट बाद दोबारा लिखें।', 'Please wait a few minutes before posting again.'));
        return;
      }
    } catch {
      /* storage blocked: skip cooldown */
    }

    setBusy(true);
    setMsg('');
    try {
      await addDoc(collection(db, 'guestbook'), {
        name: n.slice(0, 40),
        city: city.trim().slice(0, 40),
        message: m.slice(0, MAX_MSG),
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      try {
        localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
      setOk(true);
      setName('');
      setCity('');
      setMessage('');
      setMsg(t('धन्यवाद! आपका संदेश स्वीकृति के बाद यहाँ दिखेगा। जय देवनारायण! 🙏', 'Thank you! Your message will appear here after approval. Jai Devnarayan! 🙏'));
    } catch {
      setMsg(t('संदेश भेजा नहीं जा सका। कृपया दोबारा कोशिश करें।', 'Could not send your message. Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="guestbook" className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {t('अतिथि पुस्तिका', 'Guestbook')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('भगवान देवनारायण के चरणों में अपना संदेश लिखें', "Leave your message at Bhagwan Devnarayan's feet")}
          </p>
        </div>

        <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-xl p-6 mb-12 border-t-4 border-orange-500 space-y-3">
          {ok && msg ? (
            <>
              <p className="text-green-700 bg-green-50 rounded-lg p-3 text-sm">{msg}</p>
              <button type="button" onClick={() => { setOk(false); setMsg(''); }} className="w-full text-sm text-orange-600">
                {t('एक और संदेश लिखें', 'Write another message')}
              </button>
            </>
          ) : (
            <>
              <input className={field} maxLength={40} placeholder={t('आपका नाम *', 'Your name *')} value={name} onChange={(e) => setName(e.target.value)} />
              <input className={field} maxLength={40} placeholder={t('गाँव / शहर (वैकल्पिक)', 'Village / city (optional)')} value={city} onChange={(e) => setCity(e.target.value)} />
              <textarea
                className={`${field} min-h-24`}
                maxLength={MAX_MSG}
                placeholder={t('आपका संदेश *', 'Your message *')}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <p className="text-xs text-gray-500 text-right">{message.length}/{MAX_MSG}</p>
              <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} className="hidden" />
              {msg && <p className="text-sm text-red-600">{msg}</p>}
              <button
                type="button"
                onClick={submit}
                disabled={busy}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-lg disabled:opacity-50"
              >
                {busy ? t('भेजा जा रहा है...', 'Sending...') : t('संदेश भेजें', 'Post message')}
              </button>
              <p className="text-xs text-gray-500">
                {t('संदेश मंदिर समिति की जाँच के बाद दिखेगा।', 'Messages appear after the committee checks them.')}
              </p>
            </>
          )}
        </div>

        {entries.length === 0 ? (
          <p className="text-center text-gray-500">
            {t('अभी कोई संदेश नहीं है। पहला संदेश आप लिखें!', 'No messages yet. Be the first to write one!')}
          </p>
        ) : (
          <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-5">
            {entries.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: (i % 4) * 0.05 }}
                className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-orange-400"
              >
                {/* React escapes the text, so visitors cannot inject HTML */}
                <p className="text-gray-800 whitespace-pre-line break-words">{e.message}</p>
                <p className="mt-3 text-sm font-semibold text-orange-600">
                  {e.name}
                  {e.city ? <span className="font-normal text-gray-500">, {e.city}</span> : null}
                </p>
                {e.ts > 0 && (
                  <p className="text-xs text-gray-400 mt-0.5">
                    {new Date(e.ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
