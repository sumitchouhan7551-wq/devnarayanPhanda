import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock, Calendar, BookOpen, ChevronUp } from 'lucide-react';
import { usePhotos } from '../usePhotos';
import { useLang } from '../i18n';

export function Temple({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const templeImages = usePhotos('temple');
  const { t } = useLang();
  const [show, setShow] = useState(defaultOpen);

  return (
    <section id="temple" className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            देवनारायण मंदिर फंदा
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            फंदा गाँव में स्थित यह पवित्र मंदिर श्री देवनारायण भगवान की आराधना का प्रमुख केंद्र है
          </p>
        </motion.div>

        {/* Main Temple Image (always visible) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={templeImages[0]}
              alt="देवनारायण मंदिर फंदा"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h3 className="text-3xl font-bold mb-2">श्री देवनारायण मंदिर</h3>
              <p className="text-lg"> हरि हर नगर फंदा भोपाल मध्यप्रदेश</p>
            </div>
          </div>
        </motion.div>

        {/* Temple Info Cards (always visible) */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-orange-500"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <MapPin className="text-orange-600" size={24} />
              </div>
              <h4 className="text-xl font-bold text-gray-800">स्थान</h4>
            </div>
            <p className="text-gray-600">
              हरि हर नगर फंदा भोपाल मध्यप्रदेश में स्थित यह मंदिर आस-पास के क्षेत्रों से भक्तों को आकर्षित करता है।
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-yellow-500"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <Clock className="text-yellow-600" size={24} />
              </div>
              <h4 className="text-xl font-bold text-gray-800">दर्शन समय</h4>
            </div>
            <p className="text-gray-600">
              प्रातः 6:00 बजे से रात्रि 10:00 बजे तक<br />
              सभी दिन खुला रहता है
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-red-500"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <Calendar className="text-red-600" size={24} />
              </div>
              <h4 className="text-xl font-bold text-gray-800">विशेष पर्व</h4>
            </div>
            <p className="text-gray-600">
              देवनारायण जयंती, भाद्रपद शुक्ल सप्तमी और अन्य विशेष अवसरों पर भव्य आयोजन
            </p>
          </motion.div>
        </div>

        {/* Button + hidden history text */}
        <div className="mb-12">
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-expanded={show}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
          >
            {show ? <ChevronUp size={22} /> : <BookOpen size={22} />}
            {show ? t('मंदिर इतिहास छुपाएँ', 'Hide temple history') : t('मंदिर इतिहास पढ़ें', 'Read the temple history')}
          </button>

          <AnimatePresence initial={false}>
            {show && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-2xl p-8 md:p-12 text-white mt-6">
                  <h3 className="text-3xl font-bold mb-6">मंदिर का इतिहास और महत्व</h3>
                  <p className="text-lg leading-relaxed mb-4">
                    फंदा गाँव में स्थित भगवान श्री देवनारायण का यह भव्य मंदिर श्रद्धा, एकता और सांस्कृतिक गौरव का प्रतीक है।
                  </p>
                  <p className="text-lg leading-relaxed mb-4">
                    इस पवित्र मंदिर का निर्माण श्री राजमल सिंह चौहान एवं उनके परिवार (बाखुल वाले) ने कराया। उनकी दूरदर्शिता और उनके भाई श्री मोरसिंह चौहान के सहयोग ने पूरे परिवार और समाज को प्रेरित किया।  साथ ही समस्त ग्रामवासियों ने तन, मन और धन से सहयोग देकर इस सपने को साकार किया।
                  </p>
                  <p className="text-lg leading-relaxed mb-4">
                    इस पुण्य कार्य में सागर सिंह , चंदन सिंह, रमेश सिंह, अचल सिंह चौहान, विजय सिंह, गुलाब सिंह, राजेश, शक्ति सिंह और समुंदर सिंह ने अपना महत्वपूर्ण योगदान दिया।
                  </p>
                  <p className="text-lg leading-relaxed mb-4">
                    आज यह मंदिर भगवान देवनारायण के भक्तों की आस्था का प्रमुख केंद्र है। यहाँ भक्ति, त्योहार और परंपराएँ जीवित हैं, और यह स्थान लोगों की आध्यात्मिक आवश्यकताओं को निरंतर पूर्ण करता है।
                  </p>
                  <p className="text-lg leading-relaxed">
                    मंदिर में प्रतिदिन भक्तों की भीड़ लगी रहती है। विशेष पर्वों और त्योहारों पर यहाँ भव्य
                    आयोजन होते हैं, जिनमें हजारों श्रद्धालु भाग लेते हैं। मंदिर की वास्तुकला पारंपरिक
                    राजस्थानी शैली में है और यह अपनी सुंदरता के लिए प्रसिद्ध है।
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Temple Gallery (always visible) */}
        <div className="grid md:grid-cols-3 gap-6">
          {templeImages.slice(1).map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-xl shadow-lg group"
            >
              <img
                src={img}
                alt={`मंदिर छवि ${index + 1}`}
                className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">मंदिर दृश्य {index + 1}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
