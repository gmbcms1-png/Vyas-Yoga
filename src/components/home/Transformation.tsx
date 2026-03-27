import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function Transformation() {
  const gains = [
    "Better flexibility and physical strength",
    "Mental clarity and focus",
    "Deep stress relief and emotional balance",
    "Spiritual growth and self-awareness",
    "Improved posture and breathing",
    "A supportive global community"
  ];

  return (
    <section className="py-20 bg-stone-900 text-stone-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <span className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-2 block">The Results</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6 leading-tight">
              What You Will Gain From Our Training
            </h2>
            
            <p className="text-lg text-stone-300 mb-8 leading-relaxed">
              Our students often describe their time here as life-changing. Beyond learning how to touch your toes, you'll learn how to touch your soul.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {gains.map((gain, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="bg-orange-600/20 p-1 rounded-full mt-0.5">
                    <Check className="text-orange-500" size={16} />
                  </div>
                  <span className="font-medium text-stone-200">{gain}</span>
                </div>
              ))}
            </div>

            <div className="bg-stone-800 p-6 rounded-2xl border border-stone-700 relative">
              <div className="absolute -top-4 -left-4 text-6xl text-orange-500 opacity-50 font-serif">"</div>
              <p className="text-stone-300 italic mb-4 relative z-10">
                I came to Rishikesh looking for a physical workout, but I found a spiritual home. Diwakar Ji's teachings have transformed how I deal with stress back in my corporate job in London.
              </p>
              <div className="flex items-center gap-3">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" 
                  alt="Emma Thompson" 
                  className="w-12 h-12 rounded-full object-cover border-2 border-stone-600"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-white">Emma Thompson</h4>
                  <span className="text-sm text-stone-400">London, UK</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop" 
                alt="Before and After Yoga" 
                className="w-full h-64 object-cover rounded-2xl"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?q=80&w=800&auto=format&fit=crop" 
                alt="Meditation in Rishikesh" 
                className="w-full h-64 object-cover rounded-2xl mt-8"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-orange-600 text-white w-24 h-24 rounded-full flex items-center justify-center font-bold text-center shadow-2xl border-4 border-stone-900 z-10">
              Life<br/>Changing
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
