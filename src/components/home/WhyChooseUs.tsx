import { motion } from 'motion/react';
import { Heart, Users, Award, Leaf, Sun, Globe } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: <Award size={32} />,
      title: "Authentic Traditional Yoga",
      description: "Learn the pure, unadulterated form of yoga as passed down by Himalayan masters."
    },
    {
      icon: <Users size={32} />,
      title: "Small Personal Classes",
      description: "We keep our batch sizes small to ensure every student receives personal attention."
    },
    {
      icon: <Heart size={32} />,
      title: "Experienced Teacher",
      description: "Study directly under Diwakar Vyas Ji, a highly respected guru in Rishikesh."
    },
    {
      icon: <Sun size={32} />,
      title: "Peaceful Ashram Environment",
      description: "Practice in a serene setting away from the noise, perfect for deep focus."
    },
    {
      icon: <Leaf size={32} />,
      title: "Sattvik Food & Lifestyle",
      description: "Experience the yogic diet and daily routine that supports your physical and mental practice."
    },
    {
      icon: <Globe size={32} />,
      title: "International Students Welcome",
      description: "Join a diverse community of seekers from all over the world in a safe, welcoming space."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Why Choose Vyas Yoga School?
          </h2>
          <p className="text-lg text-gray-600">
            We don't just teach yoga; we provide an environment where profound transformation can happen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="p-8 rounded-2xl bg-stone-50 border border-stone-100 hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-serif">{reason.title}</h3>
              <p className="text-gray-600">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
