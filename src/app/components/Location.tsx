import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Copy, Check } from 'lucide-react';

const ADDRESS_TEXT = 'देवनारायण मंदिर, फंदा गाँव, भोपाल मध्यप्रदेश, भारत';
const MAPS_URL = 'https://maps.app.goo.gl/j3Fm6bqbEneb9dia7';
const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Devnarayan+Temple,+Phanda+Kala,+Madhya+Pradesh+462030&ll=23.2253548,77.2090148&t=k&z=19&hl=en&output=embed';

const VISITOR_INFO = [
  { icon: '📅', text: 'दर्शन समय: प्रातः 6:00 बजे से रात्रि 10:00 बजे तक' },
  { icon: '🎫', text: 'प्रवेश: निःशुल्क' },
  { icon: '👕', text: 'पोशाक: सभ्य और पारंपरिक वस्त्र अपेक्षित' },
  { icon: '📸', text: 'फोटोग्राफी: अनुमति के साथ' },
  { icon: '🚗', text: 'पार्किंग: मंदिर के पास निःशुल्क पार्किंग उपलब्ध' },
];

export function Location() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS_TEXT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="location" className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            हमारा स्थान
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            देवनारायण मंदिर, फंदा गाँव, भोपाल मध्यप्रदेश
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Column: Address, How to Reach & Visitor Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-start gap-4 mb-6">
                {/* Pulsing Map Pin Icon */}
                <div className="relative w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border-2 border-orange-400/70"
                    initial={{ scale: 1, opacity: 0.7 }}
                    animate={{ scale: 1.4, opacity: 0 }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <MapPin className="text-orange-600 relative z-10" size={24} />
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">पता</h3>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    देवनारायण मंदिर
                    <br />
                    फंदा गाँव
                    <br />
                    भोपाल मध्यप्रदेश, भारत
                  </p>
                  <motion.button
                    type="button"
                    onClick={handleCopyAddress}
                    whileTap={{ scale: 0.94 }}
                    className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full border border-orange-300 text-orange-600 hover:bg-orange-50 transition-colors"
                  >
                    {copied ? <Check size={15} className="text-green-600" /> : <Copy size={15} />}
                    {copied ? 'कॉपी हुआ' : 'पता कॉपी करें'}
                  </motion.button>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Navigation className="text-yellow-600" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">कैसे पहुंचें</h3>
                  <p className="text-gray-600 leading-relaxed">
                    फंदा गाँव, भोपाल मध्यप्रदेश के प्रमुख शहरों से सड़क मार्ग द्वारा जुड़ा हुआ है।
                    नजदीकी रेलवे स्टेशन और बस स्टैंड से आसानी से पहुंचा जा सकता है।
                  </p>
                </div>
              </div>
            </div>

            {/* Visitor Info Card with Staggered Reveal */}
            <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl p-8 text-white shadow-lg">
              <h3 className="text-2xl font-bold mb-4">आगंतुक सूचना</h3>
              <ul className="space-y-3">
                {VISITOR_INFO.map((item, i) => (
                  <motion.li
                    key={item.text}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.08 }}
                    className="flex items-start gap-2"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span>{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Google Maps Embed & Button */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <iframe
                src={MAPS_EMBED_URL}
                width="100%"
                height="500"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="देवनारायण मंदिर फंदा स्थान"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6"
            >
              <motion.a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 w-full bg-orange-600 hover:bg-orange-700 text-white text-center py-4 rounded-xl font-medium text-lg transition-colors shadow-lg"
              >
                <Navigation size={20} />
                Google Maps पर देखें
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
