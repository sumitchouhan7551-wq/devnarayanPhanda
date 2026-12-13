
import { useState } from 'react';
import { Share2, Facebook, MessageCircle, Link as LinkIcon, Check } from 'lucide-react';
import { useLang } from '../i18n';

export function ShareButtons({
  text,
  url,
  tone = 'onColor',
}: {
  text: string;
  url?: string;
  tone?: 'onColor' | 'onWhite';
}) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const link = url ?? window.location.href;

  const wa = `https://wa.me/?text=${encodeURIComponent(`${text}\n${link}`)}`;
  const fb = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: ignore */
    }
  };

  const nativeShare = () => {
    if (navigator.share) {
      navigator.share({ title: text, text, url: link }).catch(() => {});
    }
  };

  const btn =
    'flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full shadow transition-colors ' +
    (tone === 'onColor'
      ? 'bg-white/90 text-orange-700 hover:bg-white'
      : 'bg-orange-100 text-orange-700 hover:bg-orange-200');

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href={wa} target="_blank" rel="noopener noreferrer" className={btn}>
        <MessageCircle size={16} /> WhatsApp
      </a>
      <a href={fb} target="_blank" rel="noopener noreferrer" className={btn}>
        <Facebook size={16} /> Facebook
      </a>
      <button type="button" onClick={copy} className={btn}>
        {copied ? <Check size={16} /> : <LinkIcon size={16} />}
        {copied ? t('कॉपी हुआ', 'Copied') : t('लिंक कॉपी', 'Copy link')}
      </button>
      {typeof navigator !== 'undefined' && 'share' in navigator && (
        <button type="button" onClick={nativeShare} className={btn} aria-label={t('शेयर करें', 'Share')}>
          <Share2 size={16} />
        </button>
      )}
    </div>
  );
}
