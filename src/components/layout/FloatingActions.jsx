import React from 'react';
import { PhoneCall, MessageCircle, Calendar } from 'lucide-react';

const FloatingActions = ({ onOpenAppointment }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3 pointer-events-none">
      
      {/* FLOATING BOOK APPOINTMENT BUTTON - Fixed on the right side of every page */}
      <button
        onClick={onOpenAppointment}
        title="Book Appointment Step-by-Step"
        className="pointer-events-auto flex items-center space-x-2.5 px-4 py-3 bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white rounded-full shadow-2xl shadow-sky-600/40 transform hover:scale-105 active:scale-95 transition-all duration-300 group border-2 border-white/30"
      >
        <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center">
          <Calendar className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-xs tracking-wide uppercase pr-1">
          Book Appointment
        </span>
      </button>

      {/* WhatsApp Assistant Button */}
      <a
        href="https://wa.me/919876543210?text=Hello%20Nambiyappan%20Children's%20Hospital,%20I%20would%20like%20to%20enquire%20about%20pediatric%20care."
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        className="pointer-events-auto w-12 h-12 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-emerald-500/40 transform hover:scale-110 transition-all duration-300 group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-14 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          WhatsApp Assistant
        </span>
      </a>

      {/* Emergency Call Button */}
      <a
        href="tel:1066"
        title="Emergency Call 1066"
        className="pointer-events-auto w-12 h-12 bg-rose-600 hover:bg-rose-700 text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-rose-600/40 animate-pulse transform hover:scale-110 transition-all duration-300 group"
      >
        <PhoneCall className="w-5 h-5" />
        <span className="absolute right-14 bg-rose-600 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Call 1066 Emergency
        </span>
      </a>

    </div>
  );
};

export default FloatingActions;
