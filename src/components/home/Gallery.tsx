import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=auto&fm=webp&w=800&auto=format&fit=crop",
      alt: "Yoga courses",
      className: "col-span-2 row-span-2"
    },
    {
      src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=auto&fm=webp&w=800&auto=format&fit=crop",
      alt: "Students practicing",
      className: "col-span-1 row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?q=auto&fm=webp&w=800&auto=format&fit=crop",
      alt: "Meditation",
      className: "col-span-1 row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1528319725582-ddc096101511?q=auto&fm=webp&w=800&auto=format&fit=crop",
      alt: "Rishikesh nature",
      className: "col-span-1 row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=auto&fm=webp&w=800&auto=format&fit=crop",
      alt: "Ashram life",
      className: "col-span-1 row-span-1"
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-stone-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange-600 font-bold tracking-wider uppercase text-sm mb-2 block">Our Environment</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Life at Vyas Yoga School
          </h2>
          <p className="text-lg text-gray-600">
            Take a glimpse into the peaceful, spiritual atmosphere where our students practice and grow.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`rounded-2xl overflow-hidden group ${img.className}`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-medium text-lg tracking-wider">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
