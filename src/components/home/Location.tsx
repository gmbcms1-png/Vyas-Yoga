import { MapPin, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Content */}
          <div className="lg:w-1/3">
            <span className="text-orange-600 font-bold tracking-wider uppercase text-sm mb-2 block">Find Us</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              The Yoga Capital of the World
            </h2>
            
            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 mb-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-orange-100 p-3 rounded-full text-orange-600 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Address</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Vyas Yoga School<br/>
                    Tapovan, Rishikesh<br/>
                    Uttarakhand 249192, India
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 mb-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  Peaceful Environment
                </h4>
                <p className="text-gray-600 pl-4 border-l-2 border-stone-200">Located away from the main road noise, surrounded by nature.</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  Near Ganga River
                </h4>
                <p className="text-gray-600 pl-4 border-l-2 border-stone-200">Just a 10-minute walk to the holy Ganges for evening Aarti.</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  Spiritual Atmosphere
                </h4>
                <p className="text-gray-600 pl-4 border-l-2 border-stone-200">Immerse yourself in the high vibrational energy of Rishikesh.</p>
              </div>
            </div>

            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors"
            >
              <Navigation size={18} />
              Get Directions
            </a>
          </div>

          {/* Map */}
          <div className="lg:w-2/3 w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d27616.142879574745!2d78.29875149999999!3d30.103368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39091637dd3852a5%3A0x6c853c20e50e19aa!2sRishikesh%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1709643152000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
