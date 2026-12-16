import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Camera, X } from 'lucide-react';
import { db } from '../firebase';
import { uploadImage, MAX_FILE_MB } from '../cloudinary';
import { useLang } from '../i18n';

const COOLDOWN_KEY = 'lastPhotoSubmit';
const COOLDOWN_MS = 2 * 60 * 1000; // light protection only; real protection is admin approval

const field = 'w-full border rounded-lg px-3 py-2 text-sm';

export function PhotoShare() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState('');
  const [caption, setCaption] = useState('');
  const [trap, setTrap] = useState(''); // hidden field: bots fill it, people don't
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [ok, setOk] = useState(false);

  const submit = async () => {
    if (!file || busy) return;
    if (trap) return;

    try {
      const last = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
      if (Date.now() - last < COOLDOWN_MS) {
        setMsg(t('कृपया कुछ मिनट बाद दोबारा भेजें।', 'Please wait a few minutes before sending another.'));
        return;
      }
    } catch {
      /* storage blocked: skip cooldown */
    }

    setBusy(true);
    setMsg('');
    try {
      const url = await uploadImage(file);
      await addDoc(collection(db, 'submissions'), {
        url,
        caption: caption.trim().slice(0, 120),
        name: name.trim().slice(0, 40),
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      try {
        localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
      setOk(true);
      setFile(null);
      setName('');
      setCaption('');
      setMsg(t('धन्यवाद! आपकी फोटो मंदिर समिति की स्वीकृति के बाद गैलरी में दिखेगी।', 'Thank you! Your photo will appear in the gallery after the temple committee approves it.'));
    } catch (e) {
      const code = e instanceof Error ? e.message : '';
      setMsg(
        code === 'type'
          ? t('केवल JPG, PNG या WebP फोटो चुनें।', 'Please choose a JPG, PNG or WebP photo.')
          : code === 'size'
            ? t(`फोटो ${MAX_FILE_MB} MB से छोटी होनी चाहिए।`, `The photo must be smaller than ${MAX_FILE_MB} MB.`)
            : t('फोटो भेजी नहीं जा सकी। कृपया दोबारा कोशिश करें।', 'Could not send the photo. Please try again.'),
      );
    } finally {
      setBusy(false);
    }
  };

  const close = () => {
    setOpen(false);
    setOk(false);
    setMsg('');
  };

  if (!open) {
    return (
      <div className="text-center mb-10">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-shadow"
        >
          <Camera size={20} /> {t('अपनी फोटो भेजें', 'Share your photo')}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-xl p-6 mb-10 border-t-4 border-orange-500 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-800">{t('अपनी फोटो भेजें', 'Share your photo')}</h3>
        <button type="button" onClick={close} aria-label={t('बंद करें', 'Close')}>
          <X size={22} />
        </button>
      </div>

      {ok ? (
        <p className="text-green-700 bg-green-50 rounded-lg p-3 text-sm">{msg}</p>
      ) : (
        <>
          <p className="text-xs text-gray-500">
            {t(
              'आपकी फोटो समिति द्वारा जाँच के बाद ही दिखेगी। फोटो भेजकर आप इसे इस वेबसाइट पर दिखाने की अनुमति देते हैं।',
              'Your photo is shown only after the committee checks it. By sending it you allow it to be shown on this website.',
            )}
          </p>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className={field}
          />
          <input className={field} maxLength={40} placeholder={t('आपका नाम (वैकल्पिक)', 'Your name (optional)')} value={name} onChange={(e) => setName(e.target.value)} />
          <input className={field} maxLength={120} placeholder={t('फोटो के बारे में लिखें (वैकल्पिक)', 'Caption (optional)')} value={caption} onChange={(e) => setCaption(e.target.value)} />
          {/* honeypot */}
          <input
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
            className="hidden"
          />
          {msg && <p className="text-sm text-red-600">{msg}</p>}
          <button
            type="button"
            onClick={submit}
            disabled={!file || busy}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-lg disabled:opacity-50"
          >
            {busy ? t('भेजी जा रही है...', 'Sending...') : t('फोटो भेजें', 'Send photo')}
          </button>
        </>
      )}
    </div>
  );
}
