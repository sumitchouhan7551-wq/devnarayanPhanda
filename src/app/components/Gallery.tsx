import { useState, useEffect, useRef, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { collection, doc, onSnapshot, setDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';
import { Lightbox } from './Lightbox';

// NOTE: likes are saved by position (p0, p1, ...). Only add new photos at the END.
// The old base64 photo was removed. To add it back, upload it to postimg
// and put its link at the end of this list.
const galleryImages = [
  'https://i.postimg.cc/DZsyYbhV/IMG_20251230_121935588.jpg',
  'https://i.postimg.cc/pTJLCy3v/IMG_20260124_WA0107.jpg',
  'https://i.postimg.cc/sDNxYD7g/0L1A0509(1).jpg',
  'https://i.postimg.cc/B6mTYkK6/IMG_20260124_114911887.jpg',
  'https://i.postimg.cc/8PntQMQ3/IMG_9151(1).jpg',
  'https://i.postimg.cc/ryf9xxmW/Screenshot_20250429_084525_Whats_App.jpg',
  'https://i.postimg.cc/Vv8LyLst/IMG_20251229_120700577_HDR_AE.jpg',
  'https://i.postimg.cc/V6YjbkPr/0L1A0631(1).jpg',
  'https://i.postimg.cc/LsG8T3rH/IMG_20251229_154545176_HDR_AE.jpg',
  'https://i.postimg.cc/jdRdZ5kX/IMG_20251227_150325175_HDR_AE.jpg',
  'https://i.postimg.cc/pLGT9HCY/IMG_20251230_131628766.jpg',
  'https://i.postimg.cc/x1T8TCvc/IMG_20251231_112052193.jpg',
  'https://i.postimg.cc/3wzxBFP1/IMG_20251231_140506041_AE.jpg',
  'https://i.postimg.cc/XJF7Dyb9/IMG_20251231_120442880_HDR_AE.jpg',
  'https://i.postimg.cc/hvBPFP4z/IMG_20251231_121735645.jpg',
  'https://i.postimg.cc/43Y3VSFZ/IMG_20251231_115637107.jpg',
  'https://i.postimg.cc/Fz4stsFt/IMG_20251230_150708624.jpg',
  'https://i.postimg.cc/Qxjx0tnf/IMG_20251227_150313381.jpg',
  'https://i.postimg.cc/7L136Td8/20250504_115449.jpg',
  'https://i.postimg.cc/j5bjyygy/IMG_20260124_WA0108.jpg',
  'https://i.postimg.cc/bvbJGmTx/IMG_20260124_WA0088.jpg',
  'https://i.postimg.cc/VNM6SKR5/IMG_20260216_WA0076.jpg',
  'https://i.postimg.cc/gJH2sr1b/IMG_20260124_111427926_HDR_AE.jpg',
];

const LIKED_KEY = 'likedPhotos';

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // ---- Likes ----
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

  // live like counts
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

  // remember which photos this visitor already liked
  useEffect(() => {
    try {
      localStorage.setItem(LIKED_KEY, JSON.stringify(mine));
    } catch {
      /* storage blocked: ignore */
    }
  }, [mine]);

  const like = async (e: MouseEvent, i: number) => {
    e.stopPropagation(); // don't open the lightbox
    const id = `p${i}`;
    if (mine.includes(id) || inFlight.current.has(id)) return;

    inFlight.current.add(id);
    setMine((m) => [...m, id]); // show the red heart right away
    try {
      // creates the doc with count 1, or adds +1 if it already exists
      await setDoc(doc(db, 'likes', id), { count: increment(1) }, { merge: true });
    } catch {
      // write was refused: undo the red heart
      setMine((m) => m.filter((x) => x !== id));
    } finally {
      inFlight.current.delete(id);
    }
  };

  // ---- Lightbox ----
  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setCurrentIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
    } else {
      setCurrentIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            फोटो गैलरी
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            देवनारायण भगवान, मंदिर और धार्मिक आयोजनों की झलकियाँ
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, index) => {
            const id = `p${index}`;
            const liked = mine.includes(id);
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
                className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group aspect-square"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={img}
                  alt={`गैलरी फोटो ${index + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4 pointer-events-none">
                  <span className="text-white text-sm font-medium">क्लिक करके देखें</span>
                </div>

                <button
                  type="button"
                  onClick={(e) => like(e, index)}
                  aria-label={`Like photo ${index + 1}`}
                  aria-pressed={liked}
                  className="absolute top-2 right-2 z-10 bg-white/90 hover:bg-white rounded-full px-2.5 py-1 text-sm flex items-center gap-1 shadow"
                >
                  <Heart
                    size={16}
                    className={liked ? 'fill-red-500 text-red-500' : 'text-gray-600'}
                  />
                  <span className="tabular-nums">{likes[id] ?? 0}</span>
                </button>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 text-lg">
            कुल {galleryImages.length} फोटो • फोटो देखने के लिए क्लिक करें
          </p>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            images={galleryImages}
            currentIndex={currentIndex}
            onClose={closeLightbox}
            onNavigate={navigateLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
