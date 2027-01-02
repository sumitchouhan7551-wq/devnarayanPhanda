
import { motion } from 'motion/react';
import { usePhotos } from '../usePhotos';

export function Hero() {
    const [devnarayanImage] = usePhotos('hero');
    return (
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Background Image with dark-to-light glow fade-in */}
        <motion.div
          initial={{ opacity: 0.15, scale: 1.05, filter: 'brightness(0.3)' }}
          animate={{ opacity: 1, scale: 1, filter: 'brightness(1)' }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${devnarayanImage}')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </motion.div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="ml-[1px] mr-[0px] mt-[0px] mb-[24px]">
              <span className="text-6xl">🙏</span>
            </div>
            <h1 className="font-bold text-white mb-6 text-[40px]">देव दरबार फंदा</h1>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500 mx-auto mb-6" />
            <h2 className="text-2xl md:text-4xl text-orange-300 mb-8">
              श्री देवनारायण भगवान
            </h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              जय देवनारायण भगवान की। आपका स्वागत है देव दरबार फंदा में।
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="mt-12">
            <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl">
              और जानें
            </button>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path fill="#ffffff" d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" />
          </svg>
        </div>
      </section>
    );
}
