import { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useJaapOn } from '../useJaap';

export function AdminJaap() {
  const on = useJaapOn();
  const [msg, setMsg] = useState('');

  const toggle = async () => {
    try {
      await setDoc(doc(db, 'settings', 'jaap'), { on: !on });
      setMsg('Saved ✅');
    } catch {
      setMsg('Not allowed');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6 space-y-3">
      <h3 className="text-xl font-bold text-gray-800">108 Naam Jaap</h3>
      <button
        type="button"
        role="switch"
        aria-checked={!!on}
        disabled={on === null}
        onClick={toggle}
        className={`w-full py-2 rounded-lg text-white ${on ? 'bg-green-600' : 'bg-gray-500'}`}
      >
        {on ? 'ON: showing on website (tap to hide)' : 'OFF: hidden (tap to show)'}
      </button>
      {msg && <p className="text-sm">{msg}</p>}
    </div>
  );
}
