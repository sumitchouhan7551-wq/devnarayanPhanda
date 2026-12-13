import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';

export function Location() {
  return (
    <section id="location" className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4">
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
            देवनारायण मंदिर, फंदा गाँव,भोपाल मध्यप्रदेश
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-orange-600" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">पता</h3>
                  <p className="text-gray-600 leading-relaxed">
                    देवनारायण मंदिर<br />
                    फंदा गाँव<br />
                    भोपाल मध्यप्रदेश, भारत
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Navigation className="text-yellow-600" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">कैसे पहुंचें</h3>
                  <p className="text-gray-600 leading-relaxed">
                    फंदा गाँव,भोपाल मध्यप्रदेश के प्रमुख शहरों से सड़क मार्ग द्वारा जुड़ा हुआ है।
                    नजदीकी रेलवे स्टेशन और बस स्टैंड से आसानी से पहुंचा जा सकता है।
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">आगंतुक सूचना</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-2xl">📅</span>
                  <span>दर्शन समय: प्रातः 6:00 बजे से रात्रि 10:00 बजे तक</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">🎫</span>
                  <span>प्रवेश: निःशुल्क</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">👕</span>
                  <span>पोशाक: सभ्य और पारंपरिक वस्त्र अपेक्षित</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">📸</span>
                  <span>फोटोग्राफी: अनुमति के साथ</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-xl overflow-hidden shadow-2xl">
              {/* Google Maps Embed - Using a general location for  temple */}
             <iframe
  src="https://maps.google.com/maps?q=Devnarayan+Temple,+Phanda+Kala,+Madhya+Pradesh+462030&ll=23.2253548,77.2090148&t=k&z=19&hl=en&output=embed"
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
              <a
                href="https://maps.app.goo.gl/j3Fm6bqbEneb9dia7"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-orange-600 hover:bg-orange-700 text-white text-center py-4 rounded-xl font-medium text-lg transition-colors shadow-lg"
              >
                Google Maps पर देखें
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
