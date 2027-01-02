import { useEffect, useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { useUpcomingEvents } from '../useEvents';
import { useLang } from '../i18n';
import { ShareButtons } from './ShareButtons';
export function EventBanner() {
    const { t, lang } = useLang();
    const upcomingEvents = useUpcomingEvents();
    const [now, setNow] = useState(Date.now());
    useEffect(() => {
        const id = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(id);
    }, []);
    const next = upcomingEvents
        .map((e) => ({ ...e, ts: new Date(e.date).getTime() }))
        .filter((e) => e.ts > now)
        .sort((a, b) => a.ts - b.ts)[0];
    if (!next)
        return null;
    const diff = next.ts - now;
    const parts = [
        { v: Math.floor(diff / 864e5), l: t('दिन', 'Days') },
        { v: Math.floor((diff / 36e5) % 24), l: t('घंटे', 'Hours') },
        { v: Math.floor((diff / 6e4) % 60), l: t('मिनट', 'Min') },
        { v: Math.floor((diff / 1e3) % 60), l: t('सेकंड', 'Sec') },
    ];
    const title = next.title[lang];
    const dateStr = new Date(next.date).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
    return (<div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-2xl p-6 shadow-xl">
      <p className="text-sm uppercase tracking-wide text-white/90">{t('आगामी आयोजन', 'Upcoming Event')}</p>
      <h3 className="text-2xl md:text-3xl font-bold mt-1 mb-3">{title}</h3>

      <div className="flex flex-wrap gap-4 text-sm mb-4">
        <span className="flex items-center gap-1.5">
          <Calendar size={16}/> {dateStr}
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin size={16}/> {next.place[lang]}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {parts.map((p) => (<div key={p.l} className="bg-white/20 rounded-xl py-3 text-center">
            <div className="text-2xl md:text-3xl font-bold tabular-nums">{String(p.v).padStart(2, '0')}</div>
            <div className="text-xs text-white/90">{p.l}</div>
          </div>))}
      </div>

      <ShareButtons text={`${title} - ${dateStr}`}/>
    </div>);
}
