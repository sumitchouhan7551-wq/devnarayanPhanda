import { motion } from 'motion/react';
import { CalendarDays } from 'lucide-react';
import { festivals } from '../data';
import { useLang } from '../i18n';

export function Festivals() {
  const { t, lang } = useLang();

  return (
    <section id="festivals" className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{t('पर्व कैलेंडर', 'Festival Calendar')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600">{t('प्रमुख पर्व और उत्सव', 'Major festivals and utsavs')}</p>
        </div>

        <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-6">
          {festivals.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-orange-500"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
                  <CalendarDays className="text-orange-600" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-800">{f.name[lang]}</h3>
              </div>
              <p className="text-lg font-semibold text-orange-600">{f.when[lang]}</p>
              {f.note && <p className="text-sm text-gray-600 mt-2">{f.note[lang]}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
