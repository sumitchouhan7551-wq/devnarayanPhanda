import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';
import { upcomingEvents } from './data';

export function useUpcomingEvents() {
  const [events, setEvents] = useState(upcomingEvents);
  useEffect(
    () =>
      onSnapshot(
        doc(db, 'settings', 'event'),
        (s) => {
          const d = s.data();
          if (d?.date)
            setEvents([{ title: { hi: d.titleHi, en: d.titleEn }, place: { hi: d.placeHi, en: d.placeEn }, date: d.date }]);
        },
        () => {},
      ),
    [],
  );
  return events;
}
