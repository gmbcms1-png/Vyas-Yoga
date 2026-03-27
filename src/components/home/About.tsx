import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const features = [
    "Traditional yoga teaching",
    "Spiritual environment",
    "Personal attention to students",
    "Sattvik lifestyle"
  ];

  return (
    <section id="about" className="py-20 bg-stone-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=auto&fm=webp&w=800&auto=format&fit=crop" 
                alt="Yoga teacher with students in Rishikesh" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-orange-900/10 mix-blend-multiply"></div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-100 rounded-full -z-10"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-stone-200 rounded-full -z-10"></div>
          </motion.div>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <span className="text-orange-600 font-bold tracking-wider uppercase text-sm mb-2 block">About Vyas Yoga School</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              The Authentic Yoga Experience in Rishikesh
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Nestled in the foothills of the Himalayas, alongside the holy Ganges river, Vyas Yoga School offers a sanctuary for true spiritual seekers. We believe yoga is not just a physical exercise, but a profound journey of self-discovery.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our school preserves the ancient wisdom of traditional yoga, passing it down through generations. Here, you don't just learn postures; you experience a complete yogic lifestyle that transforms you from within.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange-500 shrink-0" size={24} />
                  <span className="font-medium text-gray-800">{feature}</span>
                </div>
              ))}
            </div>

            <a 
              href="#teacher" 
              className="inline-block border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-900 hover:text-white transition-colors"
            >
              Meet Our Teacher
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
