import { motion } from 'motion/react';
import { Phone, Mail, Facebook, Instagram, MessageCircle, Youtube } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            संपर्क करें
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            हमसे जुड़ें और देवनारायण भगवान की कृपा प्राप्त करें
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <h3 className="text-3xl font-bold text-gray-800 mb-8">संपर्क जानकारी</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-800 mb-1">फोन</h4>
                    <a href="tel:+919399863108" className="text-gray-600 hover:text-orange-600 transition-colors block">+91 93998 63108</a>
                    <a href="tel:+917974467551" className="text-gray-600 hover:text-orange-600 transition-colors block">+91 79744 67551</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-yellow-600" size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-800 mb-1">ईमेल</h4>
                    <a href="mailto:sumitchouhan7551@gmail.com" className="text-gray-600 hover:text-orange-600 transition-colors break-all">sumitchouhan7551@gmail.com</a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="text-xl font-bold text-gray-800 mb-4">मंदिर समिति</h4>
                <p className="text-gray-600 leading-relaxed">
                  देवनारायण मंदिर समिति फंदा के सदस्य भक्तों की सेवा में तत्पर हैं।
                  किसी भी प्रकार की जानकारी या सहायता के लिए हमसे संपर्क करें।
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl shadow-xl p-8 md:p-12 text-white">
              <h3 className="text-3xl font-bold mb-8">सोशल मीडिया</h3>
              <p className="text-lg mb-8">
                हमारे सोशल मीडिया पेज को फॉलो करें और नवीनतम अपडेट प्राप्त करें
              </p>

              <div className="space-y-4">
                <a
                  href="https://www.facebook.com/share/1Bu1XY1zv7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white/20 hover:bg-white/30 rounded-xl p-4 transition-colors"
                >
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                    <Facebook className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Facebook</h4>
                    <p className="text-sm text-white/90">हमें Facebook पर फॉलो करें</p>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/chandansinghchauhan915"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white/20 hover:bg-white/30 rounded-xl p-4 transition-colors"
                >
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                    <Instagram className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Instagram</h4>
                    <p className="text-sm text-white/90">हमें Instagram पर फॉलो करें</p>
                  </div>
                </a>

                <a
                  href="https://chat.whatsapp.com/GfCkfDNHkwnJT1dmeziloR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white/20 hover:bg-white/30 rounded-xl p-4 transition-colors"
                >
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                    <MessageCircle className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">WhatsApp Group</h4>
                    <p className="text-sm text-white/90">WhatsApp ग्रुप में शामिल हों</p>
                  </div>
                </a>

                <a
  href="https://www.youtube.com/@DevnarayanDhamPhandaany"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-4 bg-white/20 hover:bg-white/30 rounded-xl p-4 transition-colors"
>
  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
    <Youtube className="text-orange-600" size={24} />
  </div>
  <div>
    <h4 className="font-bold text-lg">YouTube</h4>
    <p className="text-sm text-white/90">हमारे YouTube चैनल पर कथा और आरती देखें</p>
  </div>
</a>

                
              </div>

              <div className="mt-8 pt-8 border-t border-white/30">
                <p className="text-sm text-white/90">
                  📱 हमारे सोशल मीडिया पेज पर आयोजनों की तस्वीरें, वीडियो और लाइव अपडेट देखें
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center bg-white rounded-2xl shadow-xl p-8 md:p-12"
        >
          <h3 className="text-3xl font-bold text-gray-800 mb-4">
            जय देवनारायण भगवान की
          </h3>
          <p className="text-xl text-gray-600 mb-6">
            आपका स्वागत है देव दरबार फंदा में। भगवान की कृपा सदा आप पर बनी रहे।
          </p>
          <div className="text-6xl">🙏</div>
        </motion.div>
      </div>
    </section>
  );
}
