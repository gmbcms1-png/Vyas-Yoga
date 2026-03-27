import { motion } from 'motion/react';
import { ArrowRight, MessageCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=auto&fm=webp&w=1920&auto=format&fit=crop" 
          alt="Yoga class" 
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-orange-900/90 mix-blend-multiply"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full mb-8 border border-white/30">
            <Clock size={16} className="text-orange-300" />
            <span className="text-sm font-medium">Limited seats available in upcoming batches</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-8 leading-tight">
            Start Your Yoga Journey in Rishikesh Today
          </h2>
          
          <p className="text-xl text-orange-100 mb-12 leading-relaxed">
            Don't wait to transform your life. Join our authentic traditional yoga courses and experience the profound benefits of practicing in the spiritual capital of the world.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link 
              to="/courses" 
              className="w-full sm:w-auto bg-white text-orange-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-colors flex items-center justify-center gap-2 shadow-xl"
            >
              View Our Courses
              <ArrowRight size={20} />
            </Link>
            
            <a 
              href="https://wa.me/1234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-green-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2 shadow-xl"
            >
              <MessageCircle size={20} />
              WhatsApp Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
