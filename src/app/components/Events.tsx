
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Music } from 'lucide-react';
import { Lightbox } from './Lightbox';
import { useLightboxHistory } from '../useLightboxHistory';

export function Events() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImages, setCurrentImages] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const closeNow = useCallback(() => setLightboxOpen(false), []);
  const { markOpen, requestClose } = useLightboxHistory(lightboxOpen, closeNow);

  const event2025Images = [
    'https://i.postimg.cc/rmc9C9xp/IMG_0454.jpg',
    'https://i.postimg.cc/2852KTJQ/0L1A6615.jpg',
    'https://i.postimg.cc/j5szJSY4/IMG_9117.jpg',
    'https://i.postimg.cc/KYh7x59w/IMG_0795.jpg',
  ];

  const event2024Images = [
    'https://i.postimg.cc/QMvdbJR6/IMG_20251227_132121056_HDR_AE.jpg',
    'https://i.postimg.cc/C5gLyLMh/IMG_20251229_153632451.jpg',
    'https://i.postimg.cc/1t65YNQJ/IMG_20251230_122653445.jpg',
    'https://i.postimg.cc/VN2kRW3B/IMG_20251227_155600064_HDR_AE.jpg',
  ];

  const openLightbox = (images: string[], index: number) => {
    setCurrentImages(images);
    setCurrentIndex(index);
    setLightboxOpen(true);
    markOpen();
  };

  const closeLightbox = () => requestClose();

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setCurrentIndex((prev) => (prev === 0 ? currentImages.length - 1 : prev - 1));
    } else {
      setCurrentIndex((prev) => (prev === currentImages.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <section id="events" className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            धार्मिक आयोजन
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            फंदा गाँव में आयोजित देवनारायण भगवान के भव्य कार्यक्रम
          </p>
        </motion.div>

        {/* Event 2025 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-2xl p-8 md:p-12 text-white mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">आयोजन 2025</h3>
                <p className="text-lg mb-4">
                 श्री देव नारायण प्राण प्रतिष्ठा एवं कथा महोत्सव 2025
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar size={20} />
                    <span>04 मई 2025</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={20} />
                    <span>5000+ भक्तगण</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Music size={20} />
                    <span>भजन संध्या</span>
                  </div>
                </div>
              </div>
              <div className="text-6xl">🎉</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {event2025Images.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group"
                onClick={() => openLightbox(event2025Images, index)}
              >
                <img
                  src={img}
                  alt={`2025 आयोजन ${index + 1}`}
                  className="w-full h-48 md:h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-lg font-medium">देखें</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-6 mt-6"
          >
            <h4 className="text-2xl font-bold text-gray-800 mb-3">कार्यक्रम विवरण</h4>
            <p className="text-gray-600 leading-relaxed">
               श्री देव नारायण प्राण प्रतिष्ठा एवं कथा महोत्सव 2025 एक भव्य एवं पावन धार्मिक आयोजन था, जो 28 अप्रैल 2025 से 04 मई 2025 तक ,श्री राम मंदिर के पास, क्षत्रिय  मोहल्ला, श्री हरिहर नगर, फंदा कला, जिला भोपाल (म.प्र.) में आयोजित किया गया था। इस महोत्सव का शुभारंभ 28 अप्रैल को प्रातः 10 बजे भव्य कलश यात्रा के साथ हुआ था तथा प्रतिदिन दोपहर 11:30 बजे से 2:30 बजे तक श्री देव नारायण कथा एवं महायज्ञानुष्ठान का आयोजन किया गया था। 03 मई 2025 (शनिवार) को वैशाख सुदी छठ के शुभ अवसर पर प्राण प्रतिष्ठा सम्पन्न हुई थी, जबकि 04 मई 2025 (रविवार) को दोपहर 1 बजे पूर्णाहुति, महाआरती एवं भंडारे का आयोजन किया गया था। इस पावन कथा का वाचन श्री श्री 1008 सावारियां जी  द्वारा किया गया था तथा  यज्ञ आचार्य पं. श्री भरत शर्मा के मार्गदर्शन में कार्यक्रम संपन्न हुआ था। समस्त ग्रामवासियों एवं भक्तगणों ने इस आयोजन में भाग लेकर भगवान श्री देव नारायण जी की कृपा प्राप्त की तथा धर्म लाभ अर्जित किया।
            </p>
          </motion.div>
        </motion.div>

        {/* Event 2024 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-8 md:p-12 text-white mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">आयोजन 2025-26 </h3>
                <p className="text-lg mb-4">
                  श्री राम स्थापना दिवस महोत्सव 
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar size={20} />
                    <span> 31 दिसंबर 2025</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={20} />
                    <span>3000+ भक्तगण</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Music size={20} />
                    <span>सप्तदिवसीय भगवान देवनारायण कथा</span>
                  </div>
                </div>
              </div>
              <div className="text-6xl">🪔</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {event2024Images.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group"
                onClick={() => openLightbox(event2024Images, index)}
              >
                <img
                  src={img}
                  alt={`श्री देव नारायण प्राण प्रतिष्ठा एवं कथा महोत्सव 2025 ${index + 1}`}
                  className="w-full h-48 md:h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-lg font-medium">देखें</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-6 mt-6"
          >
            <h4 className="text-2xl font-bold text-gray-800 mb-3">कार्यक्रम विवरण</h4>
            <p className="text-gray-600 leading-relaxed">
              श्री राम स्थापना दिवस महोत्सव का पावन आयोजन बड़े ही भव्य और श्रद्धापूर्ण वातावरण में सम्पन्न हुआ था। यह कार्यक्रम द्वितीय वर्ष में आयोजित किया गया था, जिसमें दूर-दूर से आए श्रद्धालुओं ने उत्साहपूर्वक भाग लिया था। इस अवसर पर श्री राम स्थापना दिवस महोत्सव  एवं संगीतमय देवनारायण जी की पावन कथा  का आयोजन किया गया था, जिसने पूरे वातावरण को भक्ति और आस्था से भर दिया था। भक्तों द्वारा 11000 राम नाम जाप भी किया गया था, जिसमें सभी ने एक साथ मिलकर भगवान श्रीराम के नाम का स्मरण किया था सप्तदिवसीय भगवान देवनारायण जी की पावन कथा का आयोजन श्री श्री 1008 सवारिया जी  के सानिध्य में अत्यंत भव्य और श्रद्धापूर्ण वातावरण में सम्पन्न हुआ था। इस सात दिवसीय धार्मिक कार्यक्रम में दूर-दूर से आए श्रद्धालुओं ने उत्साहपूर्वक भाग लिया था और भगवान देवनारायण जी की महिमा का श्रवण किया था। कथा के दौरान श्री सवारिया जी गुर्जर ने अपने मधुर वचनों एवं भावपूर्ण शैली में भगवान की लीलाओं, चमत्कारों और उनके जीवन के प्रेरणादायक प्रसंगों का वर्णन किया था, जिससे श्रद्धालु गहराई से प्रभावित हुए थे। पूरे आयोजन स्थल को सुंदर सजावट से सजाया गया था और भक्तिमय भजनों एवं कीर्तन से वातावरण पूरी तरह आध्यात्मिक बना हुआ था। श्रद्धालुओं ने पूरे सात दिनों तक नियमपूर्वक कथा में भाग लिया था और भगवान के प्रति अपनी आस्था प्रकट की थी। इस पावन अवसर पर भंडारे एवं प्रसाद वितरण की भी उत्तम व्यवस्था की गई थी, जिससे सभी भक्तों ने प्रेमपूर्वक प्रसाद ग्रहण किया था। यह आयोजन न केवल धार्मिक दृष्टि से महत्वपूर्ण रहा था, बल्कि इसने समाज में एकता, श्रद्धा और भक्ति का सुंदर संदेश भी फैलाया था।  ।    
             
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            images={currentImages}
            currentIndex={currentIndex}
            onClose={closeLightbox}
            onNavigate={navigateLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
