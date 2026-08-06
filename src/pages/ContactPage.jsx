import React from 'react';
import { 
  MapPin, 
  Phone, 
  PhoneCall, 
  Mail, 
  Clock, 
  Building2, 
  Calendar,
  Sparkles,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

const ContactPage = ({ onOpenAppointment }) => {
  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      
      {/* HERO BANNER */}
      <section className="bg-gradient-to-r from-slate-900 via-sky-950 to-blue-950 text-white py-14 lg:py-20 relative text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="px-3.5 py-1.5 bg-sky-500/20 rounded-full border border-sky-400/30 text-sky-200 text-xs font-extrabold uppercase tracking-wider inline-block">
            Nambiyappan Children's Hospital
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Contact Us & Appointment Desk
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Get in touch with our 24/7 pediatric emergency desk or schedule a consultation with our senior specialists.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT SIDE: Contact Info Card (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="space-y-2">
              <span className="px-3 py-1 bg-sky-100 text-sky-800 rounded-full text-xs font-extrabold uppercase tracking-wider">
                Hospital Contact Info
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900">Hospital Desk</h3>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700">
              {/* Emergency Hotline */}
              <a
                href="tel:1066"
                className="flex items-start space-x-3.5 p-4 bg-rose-50 text-rose-700 rounded-2xl border border-rose-200 font-bold hover:bg-rose-100 transition-colors"
              >
                <PhoneCall className="w-6 h-6 shrink-0 mt-0.5 animate-pulse text-rose-600" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-rose-600 font-extrabold">
                    24/7 Emergency & NICU Hotline
                  </span>
                  <span className="text-base font-black">1066 / +91 98765 43210</span>
                </div>
              </a>

              {/* Phone */}
              <div className="flex items-start space-x-3.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <Phone className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-extrabold">Mobile Number</span>
                  <span className="font-bold text-slate-900">+91 98765 43210</span>
                </div>
              </div>

              {/* Landline */}
              <div className="flex items-start space-x-3.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <Building2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-extrabold">Help Desk Landline</span>
                  <span className="font-bold text-slate-900">0462 - 2501066 / 2502233</span>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-3.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <Mail className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-extrabold">Email Address</span>
                  <span className="font-bold text-slate-900">info@nambiyappanchildrens.com</span>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-3.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <MapPin className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-extrabold">Hospital Main Address</span>
                  <span className="font-semibold text-slate-800 leading-snug">
                    No. 45, Hospital Road, Near High Court Junction, Main City Campus, Pin: 627001
                  </span>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start space-x-3.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <Clock className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-extrabold">Working Hours</span>
                  <span className="font-semibold text-slate-800">
                    24/7 Emergency, NICU & PICU | OPD: 08:00 AM - 09:00 PM
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: REPLACED WITH "BOOK MY APPOINTMENT" SECTION (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* BOOK MY APPOINTMENT PROMINENT CARD */}
            <div className="bg-gradient-to-r from-sky-700 via-blue-700 to-indigo-800 rounded-3xl p-8 sm:p-10 text-white shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Calendar className="w-48 h-48 text-white" />
              </div>

              <div className="relative z-10 space-y-4">
                <span className="px-3.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-extrabold uppercase tracking-wider text-sky-100 inline-block">
                  Easy Online Booking
                </span>

                <h3 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                  Book My Appointment
                </h3>

                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed max-w-lg">
                  Skip the waiting queue. Select your preferred branch, pediatrician, date, and time slot in our 6-step instant booking system.
                </p>

                <div className="space-y-2 pt-2 text-xs text-sky-100">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-300" />
                    <span>Instant SMS & WhatsApp confirmation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-300" />
                    <span>Choose branch and doctor of choice</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-300" />
                    <span>Secure dummy digital payments (UPI, Google Pay, Cards)</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={onOpenAppointment}
                    className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-sky-50 text-sky-800 font-extrabold text-sm rounded-2xl shadow-xl transition-all flex items-center justify-center space-x-3 transform hover:scale-105"
                  >
                    <Calendar className="w-5 h-5 text-sky-600" />
                    <span>Launch Book Appointment Process</span>
                  </button>
                </div>
              </div>
            </div>

            {/* GOOGLE MAP EMBED */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 min-h-[280px]">
              <iframe
                title="Nambiyappan Children's Hospital Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.5135!2d77.7289!3d8.7289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNDMnNDQuMCJOIDc3wrA0Myc0NC4wIkU!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                className="w-full h-full min-h-[280px] border-0"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ContactPage;
