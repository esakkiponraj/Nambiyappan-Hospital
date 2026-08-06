import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ChevronDown, 
  Menu, 
  X, 
  HeartHandshake, 
  Calendar,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { servicesList } from '../../data/servicesData';

const Navbar = ({ onOpenAppointment }) => {
  const [isSticky, setIsSticky] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  // Scroll sticky effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setServicesDropdownOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`w-full z-40 transition-all duration-300 ${
        isSticky
          ? 'sticky top-0 shadow-lg bg-white/95 backdrop-blur-md border-b border-slate-200/80'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* HOSPITAL LOGO - Always navigates to Home Page */}
          <Link
            to="/"
            onClick={() => {
              setServicesDropdownOpen(false);
              window.scrollTo(0, 0);
            }}
            className="flex items-center space-x-3 group py-1"
          >
            <div className="w-11 h-11 bg-gradient-to-tr from-sky-600 via-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-md shadow-sky-500/30 group-hover:scale-105 transition-transform duration-300">
              <HeartHandshake className="w-7 h-7 text-rose-300" />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-blue-900 via-sky-800 to-indigo-900 bg-clip-text text-transparent block">
                  NAMBIYAPPAN
                </span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-500"></span>
              </div>
              <span className="text-[10px] font-bold text-sky-600 tracking-widest uppercase block -mt-1">
                Children's Hospital
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION MENU - EXACT 6 REQUIRED ITEMS */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            
            {/* 1. Home */}
            <Link
              to="/"
              className={`px-3 py-2 text-sm font-semibold rounded-xl transition-all ${
                location.pathname === '/'
                  ? 'text-sky-700 bg-sky-50 font-bold'
                  : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            {/* 2. Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                className={`flex items-center space-x-1.5 px-3 py-2 text-sm font-semibold rounded-xl transition-all ${
                  servicesDropdownOpen || location.pathname.startsWith('/services')
                    ? 'text-sky-700 bg-sky-50 font-bold'
                    : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-sky-600' : ''}`} />
              </button>

              {/* SERVICES DROPDOWN MENU */}
              {servicesDropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-2 overflow-hidden max-h-[75vh] overflow-y-auto divide-y divide-slate-50">
                    <div className="px-3 py-2 bg-gradient-to-r from-sky-50 to-blue-50 rounded-xl mb-1 flex items-center justify-between">
                      <span className="text-xs font-bold text-sky-800 uppercase tracking-wider">Pediatric Specialties</span>
                      <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                    </div>
                    {servicesList.map((service) => (
                      <Link
                        key={service.id}
                        to={`/services/${service.slug}`}
                        onClick={() => setServicesDropdownOpen(false)}
                        className="group flex items-center justify-between p-2.5 rounded-xl hover:bg-sky-50/80 transition-colors"
                      >
                        <div>
                          <p className="text-xs font-semibold text-slate-800 group-hover:text-sky-700 transition-colors">
                            {service.title}
                          </p>
                          <p className="text-[11px] text-slate-500 line-clamp-1">
                            {service.shortDesc}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-sky-600 group-hover:translate-x-0.5 transition-all flex-shrink-0 ml-2" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 3. Technologies */}
            <Link
              to="/technologies"
              className={`px-3 py-2 text-sm font-semibold rounded-xl transition-all ${
                location.pathname.startsWith('/technologies')
                  ? 'text-sky-700 bg-sky-50 font-bold'
                  : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              Technologies
            </Link>

            {/* 4. Blog */}
            <Link
              to="/blog"
              className={`px-3 py-2 text-sm font-semibold rounded-xl transition-all ${
                location.pathname.startsWith('/blog')
                  ? 'text-sky-700 bg-sky-50 font-bold'
                  : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              Blog
            </Link>

            {/* 5. Our Branches */}
            <Link
              to="/branches"
              className={`px-3 py-2 text-sm font-semibold rounded-xl transition-all ${
                location.pathname === '/branches'
                  ? 'text-sky-700 bg-sky-50 font-bold'
                  : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              Our Branches
            </Link>

            {/* 6. Contact Us */}
            <Link
              to="/contact"
              className={`px-3 py-2 text-sm font-semibold rounded-xl transition-all ${
                location.pathname === '/contact'
                  ? 'text-sky-700 bg-sky-50 font-bold'
                  : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* RIGHT ACTION BUTTON */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={onOpenAppointment}
              className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white font-semibold text-xs rounded-xl shadow-md shadow-sky-500/20 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* MOBILE HAMBURGER TOGGLE */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-rose-500" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 max-h-[85vh] overflow-y-auto px-4 py-4 space-y-2 animate-in slide-in-from-top-2">
          
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 text-sm font-semibold text-slate-800 hover:bg-sky-50 rounded-xl"
          >
            Home
          </Link>

          {/* Mobile Services Accordion */}
          <div>
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full flex items-center justify-between py-2.5 px-3 text-sm font-semibold text-slate-800 hover:bg-sky-50 rounded-xl"
            >
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180 text-sky-600' : ''}`} />
            </button>
            {mobileServicesOpen && (
              <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-50 rounded-xl my-1 max-h-60 overflow-y-auto">
                {servicesList.map((service) => (
                  <Link
                    key={service.id}
                    to={`/services/${service.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs font-medium text-slate-700 hover:text-sky-600 py-1.5 border-b border-slate-100 last:border-none"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/technologies"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 text-sm font-semibold text-slate-800 hover:bg-sky-50 rounded-xl"
          >
            Technologies
          </Link>

          <Link
            to="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 text-sm font-semibold text-slate-800 hover:bg-sky-50 rounded-xl"
          >
            Blog
          </Link>

          <Link
            to="/branches"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 text-sm font-semibold text-slate-800 hover:bg-sky-50 rounded-xl"
          >
            Our Branches
          </Link>

          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 text-sm font-semibold text-slate-800 hover:bg-sky-50 rounded-xl"
          >
            Contact Us
          </Link>

          <div className="pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAppointment();
              }}
              className="w-full py-3 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-semibold text-sm rounded-xl flex items-center justify-center space-x-2 shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
