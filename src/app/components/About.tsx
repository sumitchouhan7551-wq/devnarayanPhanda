import { motion } from 'motion/react';

const devnarayanImage =
  'https://res.cloudinary.com/fsbootdu/image/upload/v1797409061/vhwayt32xxknalcm3khf.jpg';

export function About() {
  const aboutImages = [
    devnarayanImage,
    'https://i.postimg.cc/BbbLwvTT/1770281303279.jpg',
    'https://i.postimg.cc/6QxVthHM/0L1A6612.jpg',
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            श्री देवनारायण भगवान
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img
                src={aboutImages[0]}
                alt="देवनारायण भगवान"
                className="rounded-lg shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-lg -z-10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-orange-600">देवनारायण भगवान की लीला</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              देव नारायण भगवान राजस्थान और मध्य प्रदेश में पूजे जाने वाले एक महान लोक देवता हैं। उन्हें भगवान विष्णु का अवतार माना जाता है और उनकी पूजा श्रद्धा और भक्ति के साथ की जाती है। उनकी कथा और वीरता की गाथाएँ लोक परंपराओं में प्रसिद्ध हैं।
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              देवनारायण भगवान ने अपने जीवन काल में अनेक चमत्कार किए और लोगों की रक्षा की।
              उनकी कथा और गाथाएं आज भी गायी जाती हैं और उनके भक्त उन्हें अपना आराध्य मानते हैं।
            </p>
          </motion.div>
        </div>

        {/* History Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
        >
          <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            इतिहास और महत्व
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-white">📖</span>
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">पवित्र कथा</h4>
              <p className="text-gray-600">
                देवनारायण जी की जीवन गाथा प्रेरणा और भक्ति से भरी है। उन्होंने धर्म की रक्षा के लिए
                अनेक कार्य किए।
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-white">✨</span>
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">चमत्कार</h4>
              <p className="text-gray-600">
                देवनारायण भगवान के अनेक चमत्कारों से उनके भक्तों का जीवन धन्य हुआ है।
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-white">🙏</span>
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">भक्ति भाव</h4>
              <p className="text-gray-600">
                भक्त जन श्रद्धा और प्रेम से देवनारायण भगवान की पूजा-अर्चना करते हैं।
              </p>
            </div>
          </div>
        </motion.div>

        {/* Image Gallery */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {aboutImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-lg shadow-lg group"
            >
              <img
                src={img}
                alt={`देवनारायण भगवान ${index + 1}`}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
