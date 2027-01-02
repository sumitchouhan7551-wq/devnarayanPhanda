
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

          {/* Floating orange jugnu (ember/firefly) particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
        {[
          { left: '8%',  size: 5, delay: 0,   duration: 9 },
          { left: '16%', size: 4, delay: 2.5, duration: 11 },
          { left: '25%', size: 6, delay: 1,   duration: 10 },
          { left: '34%', size: 4, delay: 4,   duration: 12 },
          { left: '43%', size: 5, delay: 0.5, duration: 8.5 },
          { left: '52%', size: 7, delay: 3,   duration: 11.5 },
          { left: '61%', size: 4, delay: 1.5, duration: 9.5 },
          { left: '70%', size: 6, delay: 4.5, duration: 10.5 },
          { left: '78%', size: 5, delay: 2,   duration: 9 },
          { left: '86%', size: 4, delay: 0.8, duration: 12 },
          { left: '93%', size: 6, delay: 3.5, duration: 10 },
          { left: '20%', size: 3, delay: 5,   duration: 13 },
          { left: '48%', size: 3, delay: 6,   duration: 12.5 },
          { left: '74%', size: 4, delay: 5.5, duration: 11 },
        ].map((p, i) => (
          <motion.span
            key={i}
            className="absolute bottom-[-10px] rounded-full bg-orange-400"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              boxShadow: '0 0 10px 3px rgba(251, 146, 60, 0.85)',
            }}
            animate={{
              y: [0, -700],
              x: [0, i % 2 === 0 ? 18 : -18, 0],
              opacity: [0, 0.95, 0.6, 0],
              scale: [0.6, 1.2, 0.8],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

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
