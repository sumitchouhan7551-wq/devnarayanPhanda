import { useEffect, useState } from 'react';
import { doc, onSnapshot, updateDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';
import { useLang } from '../i18n';
export function VisitorCounter() {
    const { t } = useLang();
    const [total, setTotal] = useState(null);
    useEffect(() => {
        const ref = doc(db, 'stats', 'visits');
        if (!sessionStorage.getItem('counted')) {
            sessionStorage.setItem('counted', '1');
            updateDoc(ref, { total: increment(1) }).catch(() => { });
        }
        return onSnapshot(ref, (s) => setTotal(s.data()?.total ?? null), () => { });
    }, []);
    if (total === null)
        return null;
    return (<p className="text-white/90 text-sm mt-2">
      👥 {t('कुल आगंतुक', 'Total visitors')}: {total.toLocaleString('en-IN')}
    </p>);
}
