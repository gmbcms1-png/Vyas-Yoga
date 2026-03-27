import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/home/Hero';
import SocialProof from '../components/home/SocialProof';
import About from '../components/home/About';
import Teacher from '../components/home/Teacher';
import CoursesPreview from '../components/home/CoursesPreview';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Transformation from '../components/home/Transformation';
import Gallery from '../components/home/Gallery';
import Location from '../components/home/Location';
import CTA from '../components/home/CTA';
import FAQ from '../components/home/FAQ';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="flex flex-col w-full overflow-hidden">
      <Hero />
      <SocialProof />
      <About />
      <Teacher />
      <CoursesPreview />
      <WhyChooseUs />
      <Transformation />
      <Gallery />
      <Location />
      <FAQ />
      <CTA />
    </div>
  );
}
