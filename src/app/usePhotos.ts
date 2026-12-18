import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';

const img = 'https://i.postimg.cc/';

// Current photos. Used until you save new ones from /admin.
export const defaultPhotos = {
  hero: ['https://res.cloudinary.com/fsbootdu/image/upload/v1797408574/i3z9pn2iubeurcxedvt5.jpg'],
  about: [
    'https://res.cloudinary.com/fsbootdu/image/upload/v1797409061/vhwayt32xxknalcm3khf.jpg',
    img + 'BbbLwvTT/1770281303279.jpg',
    img + '6QxVthHM/0L1A6612.jpg',
  ],
  temple: [
    img + 'm2Dh1Fzt/0L1A0661.jpg',
    img + 'SKbLkGZv/0L1A0512(1).jpg',
    img + 'W4mG3JCq/0L1A0654.jpg',
    img + 'sDNxYD7g/0L1A0509(1).jpg',
  ],
  event2025: [
    img + 'rmc9C9xp/IMG_0454.jpg',
    img + '2852KTJQ/0L1A6615.jpg',
    img + 'j5szJSY4/IMG_9117.jpg',
    img + 'KYh7x59w/IMG_0795.jpg',
  ],
  event2024: [
    img + 'QMvdbJR6/IMG_20251227_132121056_HDR_AE.jpg',
    img + 'C5gLyLMh/IMG_20251229_153632451.jpg',
    img + '1t65YNQJ/IMG_20251230_122653445.jpg',
    img + 'VN2kRW3B/IMG_20251227_155600064_HDR_AE.jpg',
  ],
};

export type PhotoKey = keyof typeof defaultPhotos;

export function usePhotos(key: PhotoKey): string[] {
  const [list, setList] = useState<string[]>(defaultPhotos[key]);
  useEffect(
    () =>
      onSnapshot(
        doc(db, 'settings', 'photos'),
        (s) => {
          const saved = s.data()?.[key];
          setList(Array.isArray(saved) && saved.length ? saved : defaultPhotos[key]);
        },
        () => {},
      ),
    [key],
  );
  return list;
}
