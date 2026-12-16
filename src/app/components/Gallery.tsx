
import { useState, useEffect, useRef, useCallback, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { collection, doc, onSnapshot, setDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';
import { Lightbox } from './Lightbox';
import { PhotoShare } from './PhotoShare';
import { legacyGallery } from '../legacyGallery';
import { sized } from '../cloudinary';
import { useLang } from '../i18n';
import { useLightboxHistory } from '../useLightboxHistory';

type Photo = { id: string; url: string; caption?: string; order: number };

// Shown until the Firestore "gallery" collection has photos (see "Import old photos" in /admin).
// Ids p0, p1... match the old like counts, so no likes are lost.
const fallback: Photo[] = legacyGallery.map((url, i) => ({ id: `p${i}`, url, order: i }));

const LIKED_KEY = 'likedPhotos';

export function Gallery() {
  const { t } = useLang();
  const [photos, setPhotos] = useState<Photo[]>(fallback);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const closeNow = useCallback(() => setLightboxOpen(false), []);
  const { markOpen, requestClose } = useLightboxHistory(lightboxOpen, closeNow);

  // ---- Photos (live from Firestore) ----
  useEffect(
    () =>
      onSnapshot(
        collection(db, 'gallery'),
        (snap) => {
          if (snap.empty) return; // keep the fallback list
          const list: Photo[] = snap.docs.map((d) => ({
            id: d.id,
            url: d.data().url,
            caption: d.data().caption,
            order: d.data().order ?? 0,
          }));
          list.sort((a, b) => a.order - b.order);
          setPhotos(list);
        },
        () => {},
      ),
    [],
  );

  // ---- Likes (by photo id, so reordering or deleting never breaks counts) ----
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [mine, setMine] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(LIKED_KEY) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const inFlight = useRef(new Set<string>());

  useEffect(
    () =>
      onSnapshot(
        collection(db, 'likes'),
        (snap) => {
          const m: Record<string, number> = {};
          snap.forEach((d) => (m[d.id] = d.data().count));
          setLikes(m);
        },
        () => {},
      ),
    [],
  );

  useEffect(() => {
    try {
      localStorage.setItem(LIKED_KEY, JSON.stringify(mine));
    } catch {
      /* storage blocked: ignore */
    }
  }, [mine]);

  const like = async (e: MouseEvent, id: string) => {
    e.stopPropagation();
    if (mine.includes(id) || inFlight.current.has(id)) return;
    inFlight.current.add(id);
    setMine((m) => [...m, id]);
    try {
      await setDoc(doc(db, 'likes', id), { count: increment(1) }, { merge: true });
    } catch {
      setMine((m) => m.filter((x) => x !== id));
    } finally {
      inFlight.current.delete(id);
    }
  };

  // ---- Lightbox ----
  const navigateLightbox = (direction: 'prev' | 'next') =>
    setCurrentIndex((i) =>
      direction === 'prev'
        ? i === 0 ? photos.length - 1 : i - 1
        : i === photos.length - 1 ? 0 : i + 1,
    );

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {t('फोटो गैलरी', 'Photo Gallery')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t(
              'देवनारायण भगवान, मंदिर और धार्मिक आयोजनों की झलकियाँ',
              'Glimpses of Devnarayan Bhagwan, the temple and our events',
            )}
          </p>
        </motion.div>

        <PhotoShare />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((p, index) => {
            const liked = mine.includes(p.id);
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
                className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group aspect-square"
                onClick={() => {
                  setCurrentIndex(index);
                  setLightboxOpen(true);
                  markOpen();
                }}
              >
                <img
                  src={sized(p.url, 600)}
                  alt={p.caption || `${t('गैलरी फोटो', 'Gallery photo')} ${index + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-3 pointer-events-none">
                  <span className="text-white text-sm font-medium text-center">
                    {p.caption || t('क्लिक करके देखें', 'Tap to view')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => like(e, p.id)}
                  aria-label={`Like photo ${index + 1}`}
                  aria-pressed={liked}
                  className="absolute top-2 right-2 z-10 bg-white/90 hover:bg-white rounded-full px-2.5 py-1 text-sm flex items-center gap-1 shadow"
                >
                  <Heart size={16} className={liked ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
                  <span className="tabular-nums">{likes[p.id] ?? 0}</span>
                </button>
              </motion.div>
            );
          })}
        </div>

        <p className="text-center mt-12 text-gray-600 text-lg">
          {t(`कुल ${photos.length} फोटो • फोटो देखने के लिए क्लिक करें`, `${photos.length} photos • tap a photo to view`)}
        </p>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            images={photos.map((p) => sized(p.url, 1600))}
            currentIndex={currentIndex}
            onClose={requestClose}
            onNavigate={navigateLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
