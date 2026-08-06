import React from 'react';
import { PhoneCall, Phone, Mail, Clock, HelpCircle } from 'lucide-react';

const TopHeader = ({ onOpenEnquiry }) => {
  return (
    <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 sm:px-8 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-2">
        {/* Left Info Links */}
        <div className="flex flex-wrap items-center space-x-4 sm:space-x-6">
          <a
            href="tel:1066"
            className="flex items-center space-x-1.5 font-bold text-red-400 hover:text-red-300 transition-colors animate-pulse"
          >
            <span className="p-1 bg-red-500/20 rounded-full">
              <PhoneCall className="w-3.5 h-3.5" />
            </span>
            <span>Emergency: 1066</span>
          </a>

          <a
            href="tel:+919876543210"
            className="hidden sm:flex items-center space-x-1.5 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-sky-400" />
            <span>+91 98765 43210</span>
          </a>

          <a
            href="mailto:info@nambiyappanchildrens.com"
            className="hidden md:flex items-center space-x-1.5 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-sky-400" />
            <span>info@nambiyappanchildrens.com</span>
          </a>
        </div>

        {/* Right Info & Action */}
        <div className="flex items-center space-x-4 ml-auto sm:ml-0">
          <div className="hidden lg:flex items-center space-x-1.5 text-slate-400">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            <span>24/7 Emergency & OPD: 8:00 AM - 9:00 PM</span>
          </div>

          <button
            onClick={onOpenEnquiry}
            className="flex items-center space-x-1 px-3 py-1 bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-500 hover:to-sky-500 text-white font-medium rounded-full shadow-sm transition-all transform hover:scale-105 active:scale-95"
          >
            <HelpCircle className="w-3 h-3" />
            <span>Enquire Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
