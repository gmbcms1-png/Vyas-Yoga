import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CoursesPreview() {
  const courses = [
    {
      title: "1-Week Yoga Retreat",
      duration: "7 Days / 6 Nights",
      price: "From $350",
      description: "A perfect getaway to rejuvenate your mind and body with daily yoga, meditation, and nature.",
      includes: [
        "Daily Hatha & Ashtanga Yoga",
        "Meditation & Pranayama",
        "3 Sattvik Meals per day",
        "Private/Shared Accommodation",
        "1 Local Excursion (e.g., Ganga Aarti)"
      ]
    },
    {
      title: "100-Hour Yoga TTC",
      duration: "14 Days",
      price: "From $700",
      description: "Deepen your practice and build a strong foundation in yoga philosophy, anatomy, and asanas.",
      includes: [
        "In-depth Asana Practice",
        "Yoga Anatomy & Philosophy",
        "3 Sattvik Meals per day",
        "Accommodation included",
        "Certificate of Completion"
      ],
      popular: true
    },
    {
      title: "200-Hour Yoga TTC",
      duration: "28 Days",
      price: "From $1,200",
      description: "Comprehensive Yoga Alliance certified training to become a confident and qualified yoga teacher.",
      includes: [
        "Yoga Alliance Certification",
        "Teaching Methodology",
        "Advanced Asanas & Alignment",
        "3 Sattvik Meals & Accommodation",
        "Weekend Excursions"
      ]
    }
  ];

  return (
    <section id="courses" className="py-20 bg-stone-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange-600 font-bold tracking-wider uppercase text-sm mb-2 block">Immersive Programs</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Yoga Courses & Retreats
          </h2>
          <p className="text-lg text-gray-600">
            Choose from our carefully designed programs. Whether you want a short retreat or a full teacher training certification, we have the perfect path for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`bg-white rounded-3xl p-8 shadow-lg border-2 relative flex flex-col ${course.popular ? 'border-orange-500' : 'border-transparent'}`}
            >
              {course.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wider uppercase">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">{course.title}</h3>
              <div className="text-orange-600 font-bold mb-4">{course.duration}</div>
              <p className="text-gray-600 mb-6 flex-grow">{course.description}</p>
              
              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wider">What's Included:</h4>
                <ul className="space-y-3">
                  {course.includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">
                      <Check size={18} className="text-green-500 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-6 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xl font-bold text-gray-900">{course.price}</span>
                <Link 
                  to="/courses" 
                  className="inline-flex items-center gap-2 text-orange-600 font-bold hover:text-orange-700 transition-colors"
                >
                  View Details <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link 
            to="/courses" 
            className="inline-block bg-gray-900 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-800 transition-colors shadow-lg"
          >
            Explore All Courses & Retreats
          </Link>
        </div>
      </div>
    </section>
  );
}
