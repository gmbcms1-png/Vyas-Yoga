import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/90 backdrop-blur-sm py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center font-serif text-xl font-bold">
            V
          </div>
          <span className="font-serif text-xl font-bold text-gray-900">Vyas Yoga</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          <Link to="/" className={`font-medium hover:text-orange-600 transition-colors ${location.pathname === '/' ? 'text-orange-600' : 'text-gray-700'}`}>Home</Link>
          <Link to="/courses" className={`font-medium hover:text-orange-600 transition-colors ${location.pathname === '/courses' ? 'text-orange-600' : 'text-gray-700'}`}>Courses</Link>
          <Link to="/#about" className="font-medium text-gray-700 hover:text-orange-600 transition-colors">About Us</Link>
          <Link to="/#teacher" className="font-medium text-gray-700 hover:text-orange-600 transition-colors">Meet the Teacher</Link>
          <Link to="/#gallery" className="font-medium text-gray-700 hover:text-orange-600 transition-colors">Gallery</Link>
          <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="bg-orange-600 text-white px-5 py-2 rounded-full font-medium hover:bg-orange-700 transition-colors shadow-sm whitespace-nowrap">
            Book Now
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gray-700 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 py-4 px-4 flex flex-col gap-4">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={`font-medium p-2 rounded-md ${location.pathname === '/' ? 'bg-orange-50 text-orange-600' : 'text-gray-700'}`}>Home</Link>
          <Link to="/courses" onClick={() => setIsMobileMenuOpen(false)} className={`font-medium p-2 rounded-md ${location.pathname === '/courses' ? 'bg-orange-50 text-orange-600' : 'text-gray-700'}`}>Courses</Link>
          <Link to="/#about" onClick={() => setIsMobileMenuOpen(false)} className="font-medium p-2 rounded-md text-gray-700 hover:bg-orange-50 hover:text-orange-600">About Us</Link>
          <Link to="/#teacher" onClick={() => setIsMobileMenuOpen(false)} className="font-medium p-2 rounded-md text-gray-700 hover:bg-orange-50 hover:text-orange-600">Meet the Teacher</Link>
          <Link to="/#gallery" onClick={() => setIsMobileMenuOpen(false)} className="font-medium p-2 rounded-md text-gray-700 hover:bg-orange-50 hover:text-orange-600">Gallery</Link>
          <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="bg-orange-600 text-white px-4 py-3 rounded-md font-medium text-center mt-2">
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}
