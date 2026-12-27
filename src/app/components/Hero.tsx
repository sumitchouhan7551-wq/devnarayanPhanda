
import { motion } from 'motion/react';
import { usePhotos } from '../usePhotos';

export function Hero() {
  const [devnarayanImage] = usePhotos('hero');

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-amber-950 via-orange-950 to-stone-950"
    >
      {/* Background Image with warm overlay */}
      {devnarayanImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url('${devnarayanImage}')` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-amber-950/75 to-stone-950/60" />

      {/* Main Split Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Text & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5">
              <span className="rounded-full border border-amber-300/30 bg-amber-500/15 px-4 py-1 text-xs sm:text-sm font-medium text-amber-200 backdrop-blur-sm">
                फंदा कला · भोपाल
              </span>
              <span className="text-sm text-orange-100/85">
                जय देवनारायण भगवान की
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-3">
              देव दरबार फंदा
            </h1>

            <h2 className="text-2xl sm:text-3xl font-semibold text-amber-300 mb-5">
              श्री देवनारायण भगवान
            </h2>

            <p className="text-base sm:text-lg text-orange-50/85 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
              श्रद्धा, सेवा और लोकपरंपरा से जुड़ा पावन धाम। आइए, दर्शन करें और भगवान की कथाओं से जुड़ें।
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() =>
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-3.5 rounded-full text-base sm:text-lg font-medium hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg hover:shadow-xl cursor-pointer"
              >
                मंदिर के बारे में
              </button>
            </div>
          </motion.div>

          {/* Right Column: Darshan Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-amber-200/20 bg-white/10 p-2 backdrop-blur-md shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-900">
                {devnarayanImage && (
                  <img
                    src={devnarayanImage}
                    alt="देव दरबार फंदा मंदिर"
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <p className="text-xs uppercase tracking-wider text-amber-200/90">
                    पावन दर्शन
                  </p>
                  <p className="text-xl font-bold text-white">
                    श्री देवनारायण धाम
                  </p>
                  <p className="text-xs text-orange-100/80 mt-0.5">
                    हरि हर नगर · फंदा कला · भोपाल
                  </p>
                </div>
              </div>

              <div className="mt-2 rounded-2xl bg-white/10 px-4 py-3 text-center">
                <p className="text-xs text-orange-100/75">भक्ति और आस्था</p>
                <p className="mt-0.5 font-semibold text-amber-200">
                  जय श्री देवनारायण
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="h-auto w-full" aria-hidden="true">
          <path
            fill="#fffaf3"
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          />
        </svg>
      </div>
    </section>
  );
}
