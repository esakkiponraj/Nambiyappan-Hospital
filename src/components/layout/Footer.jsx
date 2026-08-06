import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartHandshake, 
  PhoneCall, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  Globe,
  Share2,
  MessageSquare
} from 'lucide-react';
import { servicesList } from '../../data/servicesData';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: About & Logo */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-tr from-sky-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                <HeartHandshake className="w-6 h-6 text-rose-300" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-white block">
                  NAMBIYAPPAN
                </span>
                <span className="text-[10px] font-bold text-sky-400 tracking-widest uppercase block -mt-1">
                  Children's Hospital
                </span>
              </div>
            </Link>

            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              Nambiyappan Children’s Hospital is a premier pediatric healthcare institution providing specialized newborn care, Level-III NICU, PICU, pediatric surgery, and child wellness services with compassionate round-the-clock emergency care.
            </p>

            <div className="pt-2 flex items-center space-x-3 text-slate-400">
              <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-sky-600 hover:text-white flex items-center justify-center transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Share" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-sky-500 hover:text-white flex items-center justify-center transition-colors">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Community" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors">
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 flex items-center space-x-2 text-xs text-sky-400 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>NABH & NABL Accredited Children's Hospital</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-sky-400 transition-colors flex items-center space-x-1">
                  <ChevronRight className="w-3 h-3 text-sky-500" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/technologies" className="hover:text-sky-400 transition-colors flex items-center space-x-1">
                  <ChevronRight className="w-3 h-3 text-sky-500" />
                  <span>Technologies</span>
                </Link>
              </li>
              <li>
                <Link to="/branches" className="hover:text-sky-400 transition-colors flex items-center space-x-1">
                  <ChevronRight className="w-3 h-3 text-sky-500" />
                  <span>Our Branches</span>
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-sky-400 transition-colors flex items-center space-x-1">
                  <ChevronRight className="w-3 h-3 text-sky-500" />
                  <span>Pediatric Health Blog</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-sky-400 transition-colors flex items-center space-x-1">
                  <ChevronRight className="w-3 h-3 text-sky-500" />
                  <span>Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Pediatric Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Children's Services
            </h4>
            <ul className="space-y-2 text-xs">
              {servicesList.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link to={`/services/${service.slug}`} className="hover:text-sky-400 transition-colors flex items-center space-x-1">
                    <ChevronRight className="w-3 h-3 text-sky-500" />
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Emergency & Contact Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Emergency & Contact
            </h4>
            <div className="space-y-3 text-xs">
              <a href="tel:1066" className="flex items-center space-x-2 text-red-400 hover:text-red-300 font-bold bg-red-950/40 p-2.5 rounded-xl border border-red-800/50">
                <PhoneCall className="w-4 h-4 shrink-0 animate-pulse" />
                <span>24/7 Pediatric Hotline: 1066</span>
              </a>

              <div className="flex items-start space-x-2">
                <Phone className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-start space-x-2">
                <Mail className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span>info@nambiyappanchildrens.com</span>
              </div>

              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span className="text-slate-400">No. 45, Hospital Road, Near High Court Junction, Main City Campus</span>
              </div>

              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span className="text-slate-400">24/7 NICU, PICU & Emergency Care</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-y-3">
          <div>
            © {new Date().getFullYear()} Nambiyappan Children's Hospital. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition-colors">Patient & Parent Rights</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
