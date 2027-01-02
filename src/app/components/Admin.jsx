import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { AdminModeration } from './AdminModeration';
import { AdminPhotos } from './AdminPhotos';
import { AdminJaap } from './AdminJaap';
const field = 'w-full border rounded-lg px-3 py-2';
const card = 'max-w-lg mx-auto bg-white rounded-2xl shadow-xl p-6 space-y-3';
const btn = 'w-full bg-orange-600 text-white py-2 rounded-lg';
const blank = { nameHi: '', nameEn: '', time: '', noteHi: '', noteEn: '' };
export function Admin() {
    const [user, setUser] = useState(null);
    const [email, setEmail] = useState('');
    const [pw, setPw] = useState('');
    const [f, setF] = useState({ titleHi: '', titleEn: '', placeHi: '', placeEn: '', when: '' });
    const [notice, setNotice] = useState({ textHi: '', textEn: '', on: false });
    const [aarti, setAarti] = useState([{ ...blank }, { ...blank }]);
    const [msg, setMsg] = useState('');
    useEffect(() => onAuthStateChanged(auth, setUser), []);
    // load what is already saved
    useEffect(() => {
        if (!user)
            return;
        getDoc(doc(db, 'settings', 'notice'))
            .then((s) => {
            const d = s.data();
            if (d)
                setNotice({ textHi: d.textHi ?? '', textEn: d.textEn ?? '', on: !!d.on });
        })
            .catch(() => { });
        getDoc(doc(db, 'settings', 'aarti'))
            .then((s) => {
            const items = s.data()?.items;
            if (Array.isArray(items) && items.length)
                setAarti(items);
        })
            .catch(() => { });
    }, [user]);
    const login = () => signInWithEmailAndPassword(auth, email, pw).catch(() => setMsg('Login failed'));
    const saveEvent = async () => {
        try {
            await setDoc(doc(db, 'settings', 'event'), {
                titleHi: f.titleHi, titleEn: f.titleEn, placeHi: f.placeHi, placeEn: f.placeEn,
                date: `${f.when}:00+05:30`,
            });
            setMsg('Event saved ✅ — banner updated live');
        }
        catch {
            setMsg('Not allowed');
        }
    };
    const saveNotice = async () => {
        try {
            await setDoc(doc(db, 'settings', 'notice'), notice);
            setMsg(notice.on ? 'Notice saved ✅ — showing on the site' : 'Notice saved ✅ — switched off');
        }
        catch {
            setMsg('Not allowed');
        }
    };
    const setRow = (i, patch) => setAarti((a) => a.map((r, j) => (j === i ? { ...r, ...patch } : r)));
    const saveAarti = async () => {
        const items = aarti
            .filter((a) => a.nameHi.trim() && a.time)
            .map((a) => ({
            nameHi: a.nameHi.trim(),
            nameEn: (a.nameEn || '').trim(),
            time: a.time,
            noteHi: (a.noteHi || '').trim(),
            noteEn: (a.noteEn || '').trim(),
        }));
        if (!items.length) {
            setMsg('Add at least one aarti with a Hindi name and a time');
            return;
        }
        try {
            await setDoc(doc(db, 'settings', 'aarti'), { items });
            setMsg('Aarti timings saved ✅ — updated live');
        }
        catch {
            setMsg('Not allowed');
        }
    };
    return (<section className="py-16 bg-orange-50 min-h-[70vh]">
      <div className="space-y-6 px-4">
        <div className={card}>
          <h2 className="text-2xl font-bold text-orange-600">Admin</h2>
          {!user ? (<>
              <input className={field} placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
              <input className={field} type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)}/>
              <button onClick={login} className={btn}>Login</button>
            </>) : (<button onClick={() => signOut(auth)} className="w-full text-sm text-gray-500">Logout</button>)}
          {msg && <p className="text-sm">{msg}</p>}
        </div>

        {user && (<>
            {/* Upcoming event */}
            <div className={card}>
              <h3 className="text-xl font-bold text-gray-800">Upcoming event</h3>
              <input className={field} placeholder="Title (Hindi)" value={f.titleHi} onChange={(e) => setF({ ...f, titleHi: e.target.value })}/>
              <input className={field} placeholder="Title (English)" value={f.titleEn} onChange={(e) => setF({ ...f, titleEn: e.target.value })}/>
              <input className={field} placeholder="Place (Hindi)" value={f.placeHi} onChange={(e) => setF({ ...f, placeHi: e.target.value })}/>
              <input className={field} placeholder="Place (English)" value={f.placeEn} onChange={(e) => setF({ ...f, placeEn: e.target.value })}/>
              <input className={field} type="datetime-local" value={f.when} onChange={(e) => setF({ ...f, when: e.target.value })}/>
              <button onClick={saveEvent} className={btn}>Save event</button>
            </div>

            {/* Notice bar */}
            <div className={card}>
              <h3 className="text-xl font-bold text-gray-800">Notice bar</h3>
              <input className={field} placeholder="Notice (Hindi)" value={notice.textHi} onChange={(e) => setNotice({ ...notice, textHi: e.target.value })}/>
              <input className={field} placeholder="Notice (English)" value={notice.textEn} onChange={(e) => setNotice({ ...notice, textEn: e.target.value })}/>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={notice.on} onChange={(e) => setNotice({ ...notice, on: e.target.checked })}/>
                Show on website
              </label>
              <button onClick={saveNotice} className={btn}>Save notice</button>
            </div>

            {/* Aarti timings */}
            <div className={card}>
              <h3 className="text-xl font-bold text-gray-800">Aarti timings</h3>
              <p className="text-xs text-gray-500">
                Fill the Hindi name and time. The time shows as "प्रातः 6:30 बजे" / "6:30 AM" automatically.
              </p>
              {aarti.map((a, i) => (<div key={i} className="border rounded-xl p-3 space-y-2">
                  <input className={field} placeholder="Name (Hindi), e.g. प्रातः आरती" value={a.nameHi} onChange={(e) => setRow(i, { nameHi: e.target.value })}/>
                  <input className={field} placeholder="Name (English), e.g. Morning Aarti" value={a.nameEn} onChange={(e) => setRow(i, { nameEn: e.target.value })}/>
                  <input className={field} type="time" value={a.time} onChange={(e) => setRow(i, { time: e.target.value })}/>
                  <input className={field} placeholder="Note (Hindi, optional)" value={a.noteHi ?? ''} onChange={(e) => setRow(i, { noteHi: e.target.value })}/>
                  <input className={field} placeholder="Note (English, optional)" value={a.noteEn ?? ''} onChange={(e) => setRow(i, { noteEn: e.target.value })}/>
                  <button type="button" onClick={() => setAarti((x) => x.filter((_, j) => j !== i))} className="text-sm text-red-600">
                    Remove this aarti
                  </button>
                </div>))}
              <button type="button" onClick={() => setAarti((x) => [...x, { ...blank }])} className="w-full border border-orange-600 text-orange-600 py-2 rounded-lg">
                + Add aarti
              </button>
              <button onClick={saveAarti} className={btn}>Save aarti timings</button>
            </div>
           <AdminPhotos />
            <AdminJaap />
        <AdminModeration />
          </>)}
      </div>
    </section>);
}
