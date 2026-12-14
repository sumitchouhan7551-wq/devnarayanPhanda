import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';
import { aartiSchedule, type Bi } from './data';

export type AartiItem = { name: Bi; time: Bi; note?: Bi; hour?: number };
export type RawAarti = { nameHi: string; nameEn: string; time: string; noteHi?: string; noteEn?: string };

// "06:30" -> Hindi/English text + hour (for the icon)
function formatTime(time: string) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(time);
  if (!m) return null;
  const h = Number(m[1]);
  if (h > 23) return null;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const part = h < 12 ? 'प्रातः' : h < 16 ? 'दोपहर' : h < 20 ? 'सायं' : 'रात्रि';
  return {
    hi: `${part} ${h12}:${m[2]} बजे`,
    en: `${h12}:${m[2]} ${h < 12 ? 'AM' : 'PM'}`,
    hour: h,
  };
}

// Aarti timings: from Firestore (settings/aarti) if set, else the sample list in data.ts
export function useAartiSchedule(): AartiItem[] {
  const [items, setItems] = useState<AartiItem[]>(aartiSchedule);
  useEffect(
    () =>
      onSnapshot(
        doc(db, 'settings', 'aarti'),
        (s) => {
          const raw = s.data()?.items as RawAarti[] | undefined;
          if (!Array.isArray(raw) || raw.length === 0) return;
          const out: AartiItem[] = [];
          for (const r of [...raw].sort((a, b) => a.time.localeCompare(b.time))) {
            const t = formatTime(r.time);
            if (!t || !r.nameHi) continue;
            const note = r.noteHi || r.noteEn;
            out.push({
              name: { hi: r.nameHi, en: r.nameEn || r.nameHi },
              time: { hi: t.hi, en: t.en },
              note: note ? { hi: r.noteHi || r.noteEn || '', en: r.noteEn || r.noteHi || '' } : undefined,
              hour: t.hour,
            });
          }
          if (out.length) setItems(out);
        },
        () => {},
      ),
    [],
  );
  return items;
}

// Notice bar text from Firestore (settings/notice); null when switched off
export function useNotice(): Bi | null {
  const [notice, setNotice] = useState<Bi | null>(null);
  useEffect(
    () =>
      onSnapshot(
        doc(db, 'settings', 'notice'),
        (s) => {
          const d = s.data();
          if (d?.on && (d.textHi || d.textEn)) {
            setNotice({ hi: d.textHi || d.textEn, en: d.textEn || d.textHi });
          } else {
            setNotice(null);
          }
        },
        () => {},
      ),
    [],
  );
  return notice;
}
