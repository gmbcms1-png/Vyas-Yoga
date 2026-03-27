import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function SocialProof() {
  const testimonials = [
    {
      id: 1,
      text: "I have met many yoga teachers in Rishikesh, but Diwakar Ji stands out. A true guru who teaches from the heart.",
      name: "Sarah Jenkins",
      country: "UK",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=auto&fm=webp&w=150&auto=format&fit=crop"
    },
    {
      id: 2,
      text: "The traditional approach to Hatha yoga here changed my practice completely. Highly recommended for serious seekers.",
      name: "Marcus Weber",
      country: "Germany",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=auto&fm=webp&w=150&auto=format&fit=crop"
    },
    {
      id: 3,
      text: "Peaceful environment and personal attention. I learned so much more than just physical postures.",
      name: "Elena Rossi",
      country: "Italy",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=auto&fm=webp&w=150&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          
          {/* Rating Summary */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center md:items-start md:w-1/3"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-5xl font-bold text-gray-900">4.9</span>
              <div className="flex flex-col">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={20} className="fill-orange-500 text-orange-500" />
                  ))}
                </div>
                <span className="text-sm text-gray-500 font-medium">173 Google Reviews</span>
              </div>
            </div>
            <p className="text-gray-600 text-center md:text-left mt-4">
              Trusted by students from over 40 countries for authentic yoga education.
            </p>
            <div className="mt-6 flex -space-x-4">
              {[
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=auto&fm=webp&w=100&h=100&fit=crop",
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=auto&fm=webp&w=100&h=100&fit=crop",
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=auto&fm=webp&w=100&h=100&fit=crop",
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=auto&fm=webp&w=100&h=100&fit=crop",
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=auto&fm=webp&w=100&h=100&fit=crop"
              ].map((img, i) => (
                <img 
                  key={i} 
                  src={img} 
                  alt="Student" 
                  className="w-12 h-12 rounded-full border-2 border-white object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              ))}
              <div className="w-12 h-12 rounded-full border-2 border-white bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm z-10">
                170+
              </div>
            </div>
          </motion.div>

          {/* Testimonials */}
          <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 2).map((testimonial, index) => (
              <motion.div 
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-stone-50 p-6 rounded-2xl border border-stone-100"
              >
                <div className="flex mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} className="fill-orange-400 text-orange-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-10 h-10 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{testimonial.name}</h4>
                    <span className="text-xs text-gray-500">{testimonial.country}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
