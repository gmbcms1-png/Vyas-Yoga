import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function Teacher() {
  const highlights = [
    "10+ years teaching experience",
    "Deep traditional yoga knowledge",
    "Personal mentorship for every student",
    "Expert in Hatha & Ashtanga Yoga"
  ];

  return (
    <section id="teacher" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/5]">
              <img 
                src="https://images.unsplash.com/photo-1552288092-76e7d732366c?q=auto&fm=webp&w=800&auto=format&fit=crop" 
                alt="Diwakar Vyas Ji - Yoga Guru" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <p className="text-white font-serif italic text-xl">
                  "Yoga is the journey of the self, through the self, to the self."
                </p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500 rounded-full -z-10 opacity-20"></div>
          </motion.div>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <span className="text-orange-600 font-bold tracking-wider uppercase text-sm mb-2 block">The Guru</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              Meet Your Yoga Guru – Diwakar Vyas
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Born and raised in the spiritual atmosphere of Rishikesh, Diwakar Vyas Ji has dedicated his life to the study and practice of traditional yoga. His journey began at a young age under the guidance of revered Himalayan masters.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              His teaching philosophy is rooted in authenticity and compassion. He believes that every student has a unique path, and his role is to guide them safely toward their highest potential. Students from around the world travel to Rishikesh specifically to experience his profound yet accessible teaching style.
            </p>

            <div className="bg-stone-50 p-6 rounded-xl border border-stone-100 mb-8">
              <h3 className="font-bold text-gray-900 mb-4">Why students love him:</h3>
              <ul className="space-y-3">
                {highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="bg-orange-100 p-1 rounded-full mt-0.5">
                      <Check className="text-orange-600" size={16} />
                    </div>
                    <span className="text-gray-700 font-medium">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a 
              href="https://wa.me/1234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-700 transition-colors"
            >
              Ask Diwakar Ji a Question
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
