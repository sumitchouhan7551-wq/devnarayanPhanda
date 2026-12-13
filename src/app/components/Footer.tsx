import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-r from-orange-600 to-yellow-600 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="text-2xl font-bold mb-4">देव दरबार फंदा</h3>
            <p className="text-white/90 leading-relaxed">
              श्री देवनारायण भगवान के पवित्र मंदिर में आपका स्वागत है।
              भगवान की कृपा सदा आप पर बनी रहे।
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-4">त्वरित लिंक</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() =>
                    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-white/90 hover:text-white transition-colors"
                >
                  होम
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-white/90 hover:text-white transition-colors"
                >
                  परिचय
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document.getElementById('temple')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-white/90 hover:text-white transition-colors"
                >
                  मंदिर
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-white/90 hover:text-white transition-colors"
                >
                  आयोजन
                </button>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-4">दर्शन समय</h3>
            <p className="text-white/90 mb-2">प्रातः 6:00 बजे से</p>
            <p className="text-white/90 mb-4">रात्रि 10:00 बजे तक</p>
            <p className="text-white/90">सभी दिन खुला</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="border-t border-white/30 pt-8 text-center"
        >
          <p className="text-white/90 flex items-center justify-center gap-2 flex-wrap">
            © 2025 देव दरबार फंदा | Made with{' '}
            <Heart size={16} className="text-red-300 fill-red-300" /> for श्री देवनारायण भगवान
          </p>
          <p className="text-white/80 text-sm mt-2">
            जय देवनारायण भगवान की
          </p>
          
          <button
            onClick={scrollToTop}
            className="mt-6 bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-full transition-colors"
          >
            ऊपर जाएं ↑
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
