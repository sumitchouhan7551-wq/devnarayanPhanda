import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

const field = 'w-full border rounded-lg px-3 py-2';

export function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [f, setF] = useState({ titleHi: '', titleEn: '', placeHi: '', placeEn: '', when: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  const login = () =>
    signInWithEmailAndPassword(auth, email, pw).catch(() => setMsg('Login failed'));

  const save = async () => {
    try {
      await setDoc(doc(db, 'settings', 'event'), {
        titleHi: f.titleHi, titleEn: f.titleEn, placeHi: f.placeHi, placeEn: f.placeEn,
        date: `${f.when}:00+05:30`,
      });
      setMsg('Saved ✅ — banner updated live');
    } catch {
      setMsg('Not allowed');
    }
  };

  return (
    <section className="py-16 bg-orange-50 min-h-[70vh]">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-orange-600">Admin</h2>
        {!user ? (
          <>
            <input className={field} placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className={field} type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
            <button onClick={login} className="w-full bg-orange-600 text-white py-2 rounded-lg">Login</button>
          </>
        ) : (
          <>
            <input className={field} placeholder="Title (Hindi)" value={f.titleHi} onChange={(e) => setF({ ...f, titleHi: e.target.value })} />
            <input className={field} placeholder="Title (English)" value={f.titleEn} onChange={(e) => setF({ ...f, titleEn: e.target.value })} />
            <input className={field} placeholder="Place (Hindi)" value={f.placeHi} onChange={(e) => setF({ ...f, placeHi: e.target.value })} />
            <input className={field} placeholder="Place (English)" value={f.placeEn} onChange={(e) => setF({ ...f, placeEn: e.target.value })} />
            <input className={field} type="datetime-local" value={f.when} onChange={(e) => setF({ ...f, when: e.target.value })} />
            <button onClick={save} className="w-full bg-orange-600 text-white py-2 rounded-lg">Save event</button>
            <button onClick={() => signOut(auth)} className="w-full text-sm text-gray-500">Logout</button>
          </>
        )}
        {msg && <p className="text-sm">{msg}</p>}
      </div>
    </section>
  );
}
