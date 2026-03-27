import { motion } from 'motion/react';
import { Calendar, Check, ArrowRight, BookOpen, Coffee, Home, Clock } from 'lucide-react';

export default function Courses() {
  const courses = [
    {
      id: "retreat",
      title: "1-Week Yoga Retreat",
      duration: "7 Days / 6 Nights",
      price: "From $350",
      description: "A perfect getaway to rejuvenate your mind and body. Disconnect from the daily grind and reconnect with yourself through daily yoga, meditation, and the healing nature of Rishikesh.",
      idealFor: "Beginners, stressed professionals, and anyone looking for a peaceful spiritual holiday.",
      includes: [
        "Daily Hatha & Ashtanga Yoga sessions",
        "Daily Meditation & Pranayama sessions",
        "3 nutritious Sattvik vegetarian meals per day",
        "Private or shared accommodation with en-suite bathroom",
        "1 Local Excursion (e.g., Ganga Aarti, Vashishta Cave)",
        "Ayurvedic massage (1 session)",
        "Yoga mat and props provided during stay"
      ],
      schedule: [
        "06:00 AM - Wake up & Herbal Tea",
        "06:30 AM - Hatha Yoga",
        "08:00 AM - Pranayama & Meditation",
        "09:00 AM - Breakfast",
        "10:30 AM - Free Time / Excursion",
        "01:00 PM - Lunch",
        "04:00 PM - Ashtanga Vinyasa Yoga",
        "07:00 PM - Dinner",
        "08:00 PM - Satsang / Kirtan (Optional)"
      ]
    },
    {
      id: "100h-ttc",
      title: "100-Hour Yoga Teacher Training",
      duration: "14 Days",
      price: "From $700",
      description: "Deepen your practice and build a strong foundation. This course is the first half of the 200-hour TTC, perfect for those who cannot commit to 28 days at once.",
      idealFor: "Dedicated practitioners wanting to deepen their knowledge, or those planning to complete their 200-hour certification in two parts.",
      includes: [
        "In-depth Asana Practice & Alignment",
        "Introduction to Yoga Anatomy & Physiology",
        "Yoga Philosophy (Patanjali Yoga Sutras)",
        "3 Sattvik vegetarian meals per day",
        "Accommodation included (Private/Shared)",
        "Course manual and study materials",
        "Certificate of Completion (100 hours)"
      ],
      schedule: [
        "06:00 AM - Wake up & Herbal Tea",
        "06:30 AM - Hatha Yoga & Alignment",
        "08:30 AM - Pranayama & Mantra Chanting",
        "09:30 AM - Breakfast",
        "11:00 AM - Yoga Philosophy",
        "01:00 PM - Lunch",
        "03:00 PM - Anatomy & Physiology",
        "04:30 PM - Ashtanga Vinyasa Yoga",
        "07:00 PM - Dinner"
      ]
    },
    {
      id: "200h-ttc",
      title: "200-Hour Yoga Teacher Training",
      duration: "28 Days",
      price: "From $1,200",
      description: "A comprehensive, Yoga Alliance certified training program designed to transform you into a confident, knowledgeable, and qualified yoga teacher.",
      idealFor: "Aspiring yoga teachers and serious practitioners ready for a life-changing immersion.",
      includes: [
        "Yoga Alliance Certification (RYT-200)",
        "Teaching Methodology & Practicum",
        "Advanced Asanas, Alignment & Adjustment",
        "Deep dive into Anatomy & Philosophy",
        "3 Sattvik vegetarian meals per day",
        "Accommodation included (Private/Shared)",
        "Weekend Excursions (Sunrise trek, Rafting, Temples)",
        "Complete course materials and cleansing kit (Shatkarma)"
      ],
      schedule: [
        "05:30 AM - Wake up & Cleansing (Shatkarma)",
        "06:30 AM - Traditional Hatha Yoga",
        "08:30 AM - Pranayama & Meditation",
        "09:30 AM - Breakfast",
        "11:00 AM - Yoga Philosophy",
        "12:15 PM - Teaching Methodology / Alignment",
        "01:30 PM - Lunch & Rest",
        "03:30 PM - Anatomy & Physiology",
        "04:30 PM - Ashtanga Vinyasa Yoga",
        "07:00 PM - Dinner",
        "08:00 PM - Self Study"
      ]
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6"
          >
            Courses & Retreats
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600"
          >
            Immerse yourself in the yogic lifestyle. From rejuvenating 1-week retreats to comprehensive 28-day teacher training certifications.
          </motion.p>
        </div>

        {/* Courses List */}
        <div className="space-y-16 mb-20">
          {courses.map((course, index) => (
            <motion.div 
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-stone-200"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Left Column: Main Info */}
                <div className="lg:w-1/2 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-stone-100">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="text-orange-500" size={24} />
                    <span className="text-orange-600 font-bold tracking-wider uppercase text-sm">{course.duration}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">{course.title}</h2>
                  <p className="text-xl font-bold text-gray-900 mb-6">{course.price}</p>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">{course.description}</p>
                  
                  <div className="bg-orange-50 p-6 rounded-2xl mb-8">
                    <h4 className="font-bold text-gray-900 mb-2">Ideal For:</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">{course.idealFor}</p>
                  </div>

                  <a 
                    href={`https://wa.me/1234567890?text=Hi, I am interested in booking the ${course.title}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold text-center hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 shadow-md"
                  >
                    Inquire & Book Now
                    <ArrowRight size={18} />
                  </a>
                </div>

                {/* Right Column: Details */}
                <div className="lg:w-1/2 p-8 md:p-12 bg-stone-50">
                  <div className="mb-10">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <Home className="text-orange-500" size={20} />
                      What's Included
                    </h3>
                    <ul className="space-y-3">
                      {course.includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-700">
                          <Check size={18} className="text-green-500 shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <Clock className="text-orange-500" size={20} />
                      Daily Schedule
                    </h3>
                    <div className="bg-white p-6 rounded-2xl border border-stone-200">
                      <ul className="space-y-2">
                        {course.schedule.map((item, i) => (
                          <li key={i} className="text-sm text-gray-600 border-b border-stone-100 pb-2 last:border-0 last:pb-0">
                            {item}
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-gray-400 mt-4 italic">* Schedule is subject to minor changes.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-stone-900 text-stone-300 rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto">
          <BookOpen className="text-orange-500 w-16 h-16 mx-auto mb-6 opacity-80" />
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-6">Not sure which course is right for you?</h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Our team is happy to help you choose the perfect program based on your experience level and goals. Reach out to us for a free consultation.
          </p>
          <a 
            href="https://wa.me/1234567890" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            Chat with our Advisors
          </a>
        </div>

      </div>
    </div>
  );
}
