import { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { useLang } from '../i18n';

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

const KEY = 'installPromptDismissed';
const HIDE_DAYS = 14;

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

const recentlyDismissed = () => {
  try {
    const t = Number(localStorage.getItem(KEY) || 0);
    return Date.now() - t < HIDE_DAYS * 864e5;
  } catch {
    return false;
  }
};

export function InstallPrompt() {
  const { t } = useLang();
  const [deferred, setDeferred] = useState<InstallEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (isStandalone() || recentlyDismissed()) return; // already installed, or asked recently

    const onPrompt = (e: Event) => {
      e.preventDefault(); // keep the event so we can show our own button
      setDeferred(e as InstallEvent);
      setHidden(false);
    };
    const onInstalled = () => setHidden(true);

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);

    // iPhone Safari has no install event: show a short how-to instead
    let timer: number | undefined;
    if (isIOS()) {
      setIos(true);
      timer = window.setTimeout(() => setHidden(false), 4000);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  const dismiss = () => {
    setHidden(true);
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {
      /* storage blocked: ignore */
    }
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice.catch(() => null);
    setDeferred(null);
    setHidden(true);
  };

  if (hidden || (!deferred && !ios)) return null;

  return (
    // right-24 leaves room for the chat button
    <div className="fixed bottom-5 left-4 right-24 z-30 max-w-sm bg-white rounded-2xl shadow-2xl border-l-4 border-orange-500 p-3 flex items-center gap-3">
      <div className="w-10 h-10 shrink-0 rounded-full bg-orange-100 flex items-center justify-center">
        {deferred ? <Download size={20} className="text-orange-600" /> : <Share size={20} className="text-orange-600" />}
      </div>

      <div className="flex-1 min-w-0 text-sm text-gray-700">
        <p className="font-bold text-gray-800">{t('देव दरबार ऐप', 'Dev Darbar app')}</p>
        {deferred ? (
          <p>{t('मोबाइल पर ऐप की तरह इंस्टॉल करें', 'Install it on your phone like an app')}</p>
        ) : (
          <p>
            {t(
              'Safari में Share दबाएँ, फिर "Add to Home Screen" चुनें',
              'In Safari tap Share, then "Add to Home Screen"',
            )}
          </p>
        )}
      </div>

      {deferred && (
        <button
          type="button"
          onClick={install}
          className="shrink-0 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-3 py-1.5 rounded-full"
        >
          {t('इंस्टॉल', 'Install')}
        </button>
      )}

      <button type="button" onClick={dismiss} aria-label={t('बंद करें', 'Close')} className="shrink-0 text-gray-400">
        <X size={18} />
      </button>
    </div>
  );
}
