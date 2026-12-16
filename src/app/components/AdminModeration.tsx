import { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../firebase';
import { uploadImage, sized } from '../cloudinary';
import { legacyGallery } from '../legacyGallery';

type G = { id: string; url: string; caption?: string; order: number };
type Sub = { id: string; url: string; caption?: string; name?: string };
type Entry = { id: string; name: string; city?: string; message: string; status: string };

const card = 'max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6 space-y-3';
const btn = 'text-sm px-3 py-1.5 rounded-lg';
const field = 'w-full border rounded-lg px-3 py-2';

// Render this inside <Admin> only when the user is logged in.
export function AdminModeration() {
  const [gallery, setGallery] = useState<G[]>([]);
  const [subs, setSubs] = useState<Sub[]>([]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState('');

  useEffect(() => {
    const err = () => setMsg('Could not load data. Check the Firestore rules and your admin email.');
    const u1 = onSnapshot(
      collection(db, 'gallery'),
      (s) => {
        const list = s.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<G, 'id'>) }));
        list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setGallery(list);
      },
      err,
    );
    const u2 = onSnapshot(
      query(collection(db, 'submissions'), where('status', '==', 'pending')),
      (s) => setSubs(s.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Sub, 'id'>) }))),
      err,
    );
    const u3 = onSnapshot(
      collection(db, 'guestbook'),
      (s) => setEntries(s.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Entry, 'id'>) }))),
      err,
    );
    return () => {
      u1();
      u2();
      u3();
    };
  }, []);

  const run = async (fn: () => Promise<void>, done: string) => {
    setBusy(true);
    try {
      await fn();
      setMsg(done);
    } catch {
      setMsg('Failed. Check your internet and that you are logged in as admin.');
    } finally {
      setBusy(false);
    }
  };

  // ---- Photo requests ----
  const approvePhoto = (s: Sub) =>
    run(async () => {
      const b = writeBatch(db);
      b.set(doc(collection(db, 'gallery')), {
        url: s.url,
        caption: s.caption || '',
        name: s.name || '',
        order: Date.now(), // new photos go to the end
        createdAt: serverTimestamp(),
      });
      b.delete(doc(db, 'submissions', s.id));
      await b.commit();
    }, 'Photo approved ✅ — now in the gallery');

  const rejectPhoto = (s: Sub) =>
    run(() => deleteDoc(doc(db, 'submissions', s.id)), 'Photo rejected and removed');

  // ---- Gallery manager ----
  const addPhoto = () =>
    file &&
    run(async () => {
      const url = await uploadImage(file);
      await addDoc(collection(db, 'gallery'), {
        url,
        caption: caption.trim().slice(0, 120),
        order: Date.now(),
        createdAt: serverTimestamp(),
      });
      setFile(null);
      setCaption('');
    }, 'Photo added ✅');

  const move = (i: number, dir: -1 | 1) => {
    const a = gallery[i];
    const b = gallery[i + dir];
    if (!a || !b) return;
    return run(async () => {
      const batch = writeBatch(db);
      batch.update(doc(db, 'gallery', a.id), { order: b.order });
      batch.update(doc(db, 'gallery', b.id), { order: a.order });
      await batch.commit();
    }, 'Order updated');
  };

  const saveCaption = (g: G, value: string) =>
    run(() => updateDoc(doc(db, 'gallery', g.id), { caption: value.trim().slice(0, 120) }), 'Caption saved');

  const removePhoto = (g: G) => {
    if (!confirm('Delete this photo? Its likes will also be deleted.')) return;
    return run(async () => {
      const batch = writeBatch(db);
      batch.delete(doc(db, 'gallery', g.id));
      batch.delete(doc(db, 'likes', g.id));
      await batch.commit();
    }, 'Photo deleted');
  };

  // One-time: copy the old hardcoded photos into Firestore. Ids p0, p1... keep the old likes.
  const importOld = () =>
    run(async () => {
      const batch = writeBatch(db);
      legacyGallery.forEach((url, i) =>
        batch.set(doc(db, 'gallery', `p${i}`), { url, caption: '', order: i, createdAt: serverTimestamp() }),
      );
      await batch.commit();
    }, 'Old photos imported ✅ — likes kept');

  // ---- Guestbook ----
  const pending = entries.filter((e) => e.status === 'pending');
  const approved = entries.filter((e) => e.status === 'approved');
  const approveEntry = (e: Entry) =>
    run(() => updateDoc(doc(db, 'guestbook', e.id), { status: 'approved' }), 'Message approved ✅');
  const deleteEntry = (e: Entry) => {
    if (!confirm('Delete this message?')) return;
    return run(() => deleteDoc(doc(db, 'guestbook', e.id)), 'Message deleted');
  };

  return (
    <div className="space-y-6">
      {msg && <p className="max-w-2xl mx-auto text-sm bg-white rounded-lg shadow p-3">{msg}</p>}

      {/* Photo requests */}
      <div className={card}>
        <h3 className="text-xl font-bold text-gray-800">Photo requests ({subs.length})</h3>
        {subs.length === 0 && <p className="text-sm text-gray-500">No photos waiting for approval.</p>}
        {subs.map((s) => (
          <div key={s.id} className="border rounded-xl p-3 flex gap-3">
            <img src={sized(s.url, 200)} alt="" className="w-24 h-24 object-cover rounded-lg shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm break-words">{s.caption || <i className="text-gray-400">No caption</i>}</p>
              <p className="text-xs text-gray-500 mb-2">{s.name ? `By ${s.name}` : 'Anonymous'}</p>
              <div className="flex gap-2">
                <button disabled={busy} onClick={() => approvePhoto(s)} className={`${btn} bg-green-600 text-white`}>
                  Approve
                </button>
                <button disabled={busy} onClick={() => rejectPhoto(s)} className={`${btn} bg-red-100 text-red-700`}>
                  Reject
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Guestbook */}
      <div className={card}>
        <h3 className="text-xl font-bold text-gray-800">Guestbook requests ({pending.length})</h3>
        {pending.length === 0 && <p className="text-sm text-gray-500">No messages waiting for approval.</p>}
        {pending.map((e) => (
          <div key={e.id} className="border rounded-xl p-3">
            <p className="text-sm whitespace-pre-line break-words">{e.message}</p>
            <p className="text-xs text-gray-500 mb-2">
              {e.name}
              {e.city ? `, ${e.city}` : ''}
            </p>
            <div className="flex gap-2">
              <button disabled={busy} onClick={() => approveEntry(e)} className={`${btn} bg-green-600 text-white`}>
                Approve
              </button>
              <button disabled={busy} onClick={() => deleteEntry(e)} className={`${btn} bg-red-100 text-red-700`}>
                Delete
              </button>
            </div>
          </div>
        ))}
        {approved.length > 0 && (
          <details className="pt-2">
            <summary className="text-sm text-gray-600 cursor-pointer">Approved messages ({approved.length})</summary>
            <div className="space-y-2 mt-2">
              {approved.map((e) => (
                <div key={e.id} className="border rounded-lg p-2 flex items-start gap-2">
                  <p className="flex-1 text-sm break-words">
                    {e.message} <span className="text-gray-500">— {e.name}</span>
                  </p>
                  <button disabled={busy} onClick={() => deleteEntry(e)} className={`${btn} bg-red-100 text-red-700`}>
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </details>
        )}
      </div>

      {/* Gallery manager */}
      <div className={card}>
        <h3 className="text-xl font-bold text-gray-800">Gallery ({gallery.length})</h3>

        {gallery.length === 0 && (
          <div className="bg-orange-50 rounded-lg p-3 text-sm space-y-2">
            <p>The gallery is still using the old hardcoded list. Import it once to manage it here.</p>
            <button disabled={busy} onClick={importOld} className={`${btn} bg-orange-600 text-white`}>
              Import old photos
            </button>
          </div>
        )}

        <div className="border rounded-xl p-3 space-y-2">
          <p className="text-sm font-semibold">Add a photo</p>
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className={field} />
          <input className={field} maxLength={120} placeholder="Caption (optional)" value={caption} onChange={(e) => setCaption(e.target.value)} />
          <button disabled={!file || busy} onClick={addPhoto} className={`${btn} bg-orange-600 text-white disabled:opacity-50`}>
            {busy ? 'Please wait...' : 'Upload photo'}
          </button>
        </div>

        {gallery.map((g, i) => (
          <div key={g.id} className="border rounded-xl p-3 flex gap-3 items-center">
            <img src={sized(g.url, 200)} alt="" className="w-20 h-20 object-cover rounded-lg shrink-0" />
            <div className="flex-1 min-w-0 space-y-2">
              <input
                className={field}
                maxLength={120}
                placeholder="Caption"
                defaultValue={g.caption ?? ''}
                onBlur={(e) => e.target.value !== (g.caption ?? '') && saveCaption(g, e.target.value)}
              />
              <div className="flex flex-wrap gap-2">
                <button disabled={busy || i === 0} onClick={() => move(i, -1)} className={`${btn} bg-gray-100 disabled:opacity-40`}>
                  ↑ Up
                </button>
                <button disabled={busy || i === gallery.length - 1} onClick={() => move(i, 1)} className={`${btn} bg-gray-100 disabled:opacity-40`}>
                  ↓ Down
                </button>
                <button disabled={busy} onClick={() => removePhoto(g)} className={`${btn} bg-red-100 text-red-700`}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
