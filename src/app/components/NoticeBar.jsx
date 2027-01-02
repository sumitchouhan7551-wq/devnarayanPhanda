import { useState } from 'react';
import { Megaphone, X } from 'lucide-react';
import { useNotice } from '../useSettings';
import { useLang } from '../i18n';
export function NoticeBar() {
    const { lang, t } = useLang();
    const notice = useNotice();
    const [hidden, setHidden] = useState(false);
    if (!notice || hidden)
        return null;
    return (<div className="fixed top-20 left-0 right-0 z-30 bg-red-600 text-white shadow">
      <div className="container mx-auto px-4 py-2 flex items-center gap-3 text-sm md:text-base">
        <Megaphone size={18} className="shrink-0"/>
        <p className="flex-1">{notice[lang]}</p>
        <button type="button" onClick={() => setHidden(true)} aria-label={t('बंद करें', 'Close')}>
          <X size={18}/>
        </button>
      </div>
    </div>);
}
