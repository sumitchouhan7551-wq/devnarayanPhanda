
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, ChevronUp } from 'lucide-react';
import { historyIntro, historyItems } from '../data';
import { useLang } from '../i18n';

export function History({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const { t, lang } = useLang();
  const [show, setShow] = useState(defaultOpen);

  return (
    <section id="history" className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {t('भगवान देवनारायण की गाथा ', 'History of Bhagwan Devnarayan')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{historyIntro[lang]}</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-expanded={show}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
          >
            {show ? <ChevronUp size={22} /> : <BookOpen size={22} />}
            {show ? t('इतिहास छुपाएँ', 'Hide history') : t('इतिहास पढ़ें', 'Read the history')}
          </button>

          <AnimatePresence initial={false}>
            {show && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-8 space-y-6 border-l-4 border-orange-300 pl-6">
                  {historyItems.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.05 }}
                      className="relative bg-white rounded-xl shadow-lg p-6"
                    >
                      <span className="absolute -left-[2.35rem] top-6 w-6 h-6 rounded-full bg-orange-500 border-4 border-white" />
                      <h3 className="text-2xl font-bold text-orange-600 mb-2">
                        <span className="mr-2" aria-hidden="true">{item.icon}</span>
                        {item.title[lang]}
                      </h3>
                      <p className="text-gray-700 leading-relaxed whitespace-pre-line">{item.text[lang]}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
