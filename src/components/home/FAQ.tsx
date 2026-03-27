import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      question: "Do beginners join yoga courses?",
      answer: "Absolutely! Our courses are designed for all levels. Diwakar Ji provides modifications and personal attention to ensure beginners practice safely while building a strong foundation."
    },
    {
      question: "How long are the courses?",
      answer: "We offer 1-week intensive retreats, and 200-hour Teacher Training Courses (typically 28 days). You can choose what fits your schedule best."
    },
    {
      question: "Do you offer private sessions?",
      answer: "Yes, we highly recommend private sessions for those seeking personalized guidance, dealing with specific injuries, or wanting to deepen a particular aspect of their practice."
    },
    {
      question: "What should I bring?",
      answer: "Comfortable, modest clothing suitable for stretching. We provide high-quality yoga mats and props, but you are welcome to bring your own. A reusable water bottle is also recommended."
    },
    {
      question: "Is accommodation provided?",
      answer: "We have partnerships with nearby ashrams and guesthouses. When you book a multi-day course, we can arrange clean, safe, and peaceful accommodation for you."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-stone-50">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-bold tracking-wider uppercase text-sm mb-2 block">Common Questions</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know before joining our yoga school in Rishikesh.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-bold text-gray-900 text-lg pr-8">{faq.question}</span>
                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === index ? 'bg-orange-100 text-orange-600' : 'bg-stone-100 text-gray-500'}`}>
                  {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 pt-0 text-gray-600 leading-relaxed border-t border-stone-100 mt-2 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a 
            href="https://wa.me/1234567890" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-orange-600 font-bold hover:text-orange-700 transition-colors"
          >
            Chat with us on WhatsApp <ChevronDown className="rotate-[-90deg]" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
