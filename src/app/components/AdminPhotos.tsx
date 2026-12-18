import { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { uploadImage, sized } from '../cloudinary';
import { usePhotos, type PhotoKey } from '../usePhotos';

const sections: { key: PhotoKey; title: string; single?: boolean }[] = [
  { key: 'hero', title: 'Hero background', single: true },
  { key: 'about', title: 'About (first photo is the large one)' },
  { key: 'temple', title: 'Temple (first photo is the large one)' },
  { key: 'event2025', title: 'Event 2025' },
  { key: 'event2024', title: 'Event 2025-26' },
];

const btn = 'text-sm px-3 py-1.5 rounded-lg bg-gray-100 cursor-pointer disabled:opacity-40';

function Section({ id, title, single }: { id: PhotoKey; title: string; single?: boolean }) {
  const photos = usePhotos(id);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const save = async (list: string[]) => {
    await setDoc(doc(db, 'settings', 'photos'), { [id]: list }, { merge: true });
  };

  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    setMsg('Please wait...');
    try {
      await task();
      setMsg('Saved ✅');
    } catch {
      setMsg('Failed. Check the photo (JPG/PNG/WebP, under 10 MB), internet and login.');
    } finally {
      setBusy(false);
    }
  };

  // index = -1 adds a new photo, otherwise replaces that one
  const picker = (label: string, index: number) => (
    <label className={btn}>
      {label}
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        disabled={busy}
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          run(async () => {
            const url = await uploadImage(file);
            await save(index < 0 ? [...photos, url] : photos.map((p, i) => (i === index ? url : p)));
          });
        }}
      />
    </label>
  );

  return (
    <div className="border rounded-xl p-3 space-y-2">
      <p className="font-semibold text-gray-800">{title}</p>
      {photos.map((url, i) => (
        <div key={url + i} className="flex items-center gap-2 flex-wrap">
          <img src={sized(url, 200)} alt="" className="w-20 h-20 object-cover rounded-lg" />
          {picker('Change', i)}
          {!single && i > 0 && (
            <button
              type="button"
              disabled={busy}
              className={btn}
              onClick={() => run(() => save([url, ...photos.filter((_, j) => j !== i)]))}
            >
              Make first
            </button>
          )}
          {!single && photos.length > 1 && (
            <button
              type="button"
              disabled={busy}
              className={btn}
              onClick={() => {
                if (confirm('Remove this photo?')) run(() => save(photos.filter((_, j) => j !== i)));
              }}
            >
              Delete
            </button>
          )}
        </div>
      ))}
      {!single && picker('+ Add photo', -1)}
      {msg && <p className="text-sm">{msg}</p>}
    </div>
  );
}

export function AdminPhotos() {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6 space-y-3">
      <h3 className="text-xl font-bold text-gray-800">Website photos</h3>
      {sections.map((s) => (
        <Section key={s.key} id={s.key} title={s.title} single={s.single} />
      ))}
    </div>
  );
}
