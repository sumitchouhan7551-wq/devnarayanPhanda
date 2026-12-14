import { useState } from 'react';
import { Sunrise, Sun, Sunset, Moon, BookOpen, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { aartiText, aartiTitle, aartiRefrain } from '../data';
import { useAartiSchedule } from '../useSettings';
import { useLang } from '../i18n';
import { ShareButtons } from './ShareButtons';

const icons = [Sunrise, Sun, Sunset, Moon];

const pickIcon = (hour: number | undefined, i: number) => {
  if (hour === undefined) return icons[i % icons.length];
  if (hour < 10) return Sunrise;
  if (hour < 16) return Sun;
  if (hour < 20) return Sunset;
  return Moon;
};

const sizes = ['text-base', 'text-lg', 'text-xl', 'text-2xl'];

export function Aarti({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const { t, lang } = useLang();
  const [showText, setShowText] = useState(defaultOpen);
  const schedule = useAartiSchedule();
  const [sizeIdx, setSizeIdx] = useState(1);

  return (
    <section id="aarti" className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{t('आरती', 'Aarti')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600">{t('दैनिक आरती का समय और आरती पाठ', 'Daily aarti timings and the aarti text')}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {schedule.map((a, i) => {
            const Icon = pickIcon(a.hour, i);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center border-t-4 border-orange-500"
              >
                <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-orange-600" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">{a.name[lang]}</h3>
                <p className="text-2xl font-bold text-orange-600">{a.time[lang]}</p>
                {a.note && <p className="text-xs text-gray-500 mt-2">{a.note[lang]}</p>}
              </motion.div>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto">
          <button
            type="button"
            onClick={() => setShowText((s) => !s)}
            aria-expanded={showText}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
          >
            {showText ? <ChevronUp size={22} /> : <BookOpen size={22} />}
            {showText ? t('आरती छुपाएँ', 'Hide aarti') : t('आरती पढ़ें', 'Read the aarti')}
          </button>

          <AnimatePresence initial={false}>
            {showText && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 mt-6 border-t-4 border-orange-500">
                  <div className="flex justify-center items-center gap-2 mb-6">
                    <button
                      type="button"
                      onClick={() => setSizeIdx((i) => Math.max(0, i - 1))}
                      disabled={sizeIdx === 0}
                      aria-label={t('अक्षर छोटे करें', 'Smaller text')}
                      className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 disabled:opacity-40"
                    >
                      A−
                    </button>
                    <button
                      type="button"
                      onClick={() => setSizeIdx((i) => Math.min(sizes.length - 1, i + 1))}
                      disabled={sizeIdx === sizes.length - 1}
                      aria-label={t('अक्षर बड़े करें', 'Larger text')}
                      className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 disabled:opacity-40"
                    >
                      A+
                    </button>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-orange-600 text-center mb-8">
                    {aartiTitle[lang]}
                  </h3>

                  <div className="space-y-6 text-center">
                    {aartiText.map((part, i) =>
                      part.refrain ? (
                        <p
                          key={i}
                          className="italic font-semibold text-orange-700 bg-orange-50 rounded-xl py-3 px-4"
                        >
                          <span className="text-xs not-italic text-orange-500 block mb-1">
                            {t('(टेक)', '(Refrain)')}
                          </span>
                          {aartiRefrain}
                        </p>
                      ) : (
                        <p key={i} className={`${sizes[sizeIdx]} text-gray-800 leading-loose`}>
                          {part.lines.map((line, j) => (
                            <span key={j} className="block">
                              {line}
                            </span>
                          ))}
                        </p>
                      ),
                    )}
                  </div>

                  <div className="mt-8 pt-6 border-t flex justify-center">
                    <ShareButtons tone="onWhite" text={aartiTitle[lang]} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
