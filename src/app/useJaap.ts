import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';

// null = still loading, true = show, false = hidden (default)
export function useJaapOn() {
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(
    () =>
      onSnapshot(
        doc(db, 'settings', 'jaap'),
        (s) => setOn(s.data()?.on === true),
        () => setOn(false),
      ),
    [],
  );
  return on;
}
