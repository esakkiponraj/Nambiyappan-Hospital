import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  PhoneCall, 
  ChevronRight, 
  ShieldCheck, 
  Award, 
  Stethoscope, 
  Building2, 
  Sparkles,
  Cpu
} from 'lucide-react';

import { servicesList } from '../data/servicesData';
import { technologiesList } from '../data/technologiesData';
import { branchesList } from '../data/branchesData';

const whyChooseUsList = [
  {
    title: "Super-Specialized Pediatricians",
    desc: "Over 20+ board-certified pediatric specialists, neonatologists, and pediatric surgeons.",
    icon: Stethoscope
  },
  {
    title: "Level-III NICU & PICU Care",
    desc: "Round-the-clock intensive care equipped with advanced Servo ventilators and warmers.",
    icon: ShieldCheck
  },
  {
    title: "Child-Friendly Diagnostic Hub",
    desc: "3.0T Silent MRI scanner, low-dose pediatric 128-slice CT, and micro-volume pathology lab.",
    icon: Cpu
  },
  {
    title: "Painless Immunization & Growth",
    desc: "WHO & IAP compliant painless vaccines with digital immunization tracking passports.",
    icon: Award
  }
];

const HomePage = ({ onOpenAppointment }) => {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 space-y-16 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-r from-sky-950 via-blue-900 to-indigo-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-400/20 via-transparent to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Text */}
            <div className="lg:col-span-7 space-y-6">
              
              <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-sky-500/20 backdrop-blur-md rounded-full border border-sky-400/30 text-sky-200 text-xs font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-rose-300" />
                <span>Nambiyappan Children's Hospital</span>
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Compassionate & Precision Care for Your Child's Future
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Welcome to <strong className="text-sky-300">Nambiyappan Children's Hospital</strong>. Dedicated exclusively to infants, toddlers, children, and teenagers with Level-III NICU, PICU, painless immunization, and 24/7 pediatric emergency retrieval.
              </p>

              {/* HERO ACTION BUTTONS */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenAppointment()}
                  className="px-8 py-4 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-xl shadow-sky-500/30 hover:shadow-sky-500/50 transform hover:-translate-y-0.5 transition-all flex items-center space-x-3"
                >
                  <Calendar className="w-5 h-5 text-white" />
                  <span>Book Appointment</span>
                </button>

                <Link
                  to="/branches"
                  className="px-6 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold text-sm sm:text-base rounded-2xl transition-all flex items-center space-x-2"
                >
                  <Building2 className="w-5 h-5 text-sky-300" />
                  <span>Our Branches</span>
                </Link>
              </div>

              {/* Key Trust Stats */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 max-w-lg">
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-sky-300">25,000+</p>
                  <p className="text-[11px] text-slate-300 uppercase font-semibold">Healthy Children</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-rose-300">24/7</p>
                  <p className="text-[11px] text-slate-300 uppercase font-semibold">NICU & PICU</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-emerald-300">99.4%</p>
                  <p className="text-[11px] text-slate-300 uppercase font-semibold">Parent Satisfaction</p>
                </div>
              </div>

            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 relative">
                <img
                  src="/hero-pediatrician.jpg"
                  alt="Nambiyappan Children's Hospital Pediatric Doctor & Children"
                  className="w-full h-[420px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>

                {/* Floating Emergency Bottom Card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur-md rounded-2xl border border-white/50 text-slate-900 shadow-xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-extrabold text-sky-800">24/7 Pediatric Emergency Desk</p>
                    <p className="text-[11px] text-slate-600 font-semibold">Call Hotline: 1066</p>
                  </div>
                  <a
                    href="tel:1066"
                    className="p-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-extrabold text-xs flex items-center space-x-1.5 shadow-md animate-pulse transition-all"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call 1066</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. PEDIATRIC SERVICES GRID SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-sky-600 uppercase tracking-wider">Specialized Pediatric Care</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
              Children's Hospital Services
            </h2>
          </div>
          <Link
            to="/services/pediatrics"
            className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center space-x-1"
          >
            <span>View All Services Dropdown</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.slice(0, 6).map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between group hover:shadow-xl hover:border-sky-200 transition-all duration-300"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-700 font-extrabold text-lg group-hover:bg-sky-600 group-hover:text-white transition-colors">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to={`/services/${service.slug}`}
                  className="text-xs font-bold text-sky-600 group-hover:text-sky-700 flex items-center space-x-1"
                >
                  <span>Learn Details</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => onOpenAppointment()}
                  className="px-3.5 py-1.5 bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white font-extrabold text-xs rounded-xl transition-all flex items-center space-x-1.5 shadow-sm"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TECHNOLOGIES & EQUIPMENT PREVIEW */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold text-sky-400 uppercase tracking-wider">Advanced Facilities</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Medical Equipment & Technology
              </h2>
            </div>
            <Link
              to="/technologies"
              className="text-xs font-bold text-sky-400 hover:text-sky-300 flex items-center space-x-1"
            >
              <span>Explore All Technologies</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {technologiesList.slice(0, 4).map((tech) => (
              <div key={tech.id} className="bg-slate-800/80 rounded-2xl overflow-hidden border border-slate-700 flex flex-col justify-between group">
                <img src={tech.image} alt={tech.name} className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="p-5 space-y-2 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider block">{tech.category}</span>
                    <h4 className="font-extrabold text-sm text-white">{tech.name}</h4>
                  </div>
                  <Link to={`/technologies/${tech.slug}`} className="text-xs font-bold text-sky-400 hover:underline pt-2 block">
                    View Specs →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR BRANCHES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-extrabold text-sky-600 uppercase tracking-wider">Network Locations</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Nambiyappan Hospital Branches
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {branchesList.map((branch) => (
            <div key={branch.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row items-center gap-6">
              <img src={branch.image} alt={branch.name} className="w-full sm:w-40 h-36 rounded-2xl object-cover" />
              <div className="space-y-3 flex-grow">
                <h4 className="font-extrabold text-base text-slate-900">{branch.name}</h4>
                <p className="text-xs text-slate-500">{branch.address}</p>
                <p className="text-xs font-bold text-sky-700">Call: {branch.mobile}</p>
                <div className="flex items-center space-x-3 pt-1">
                  <a href={branch.mapUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-slate-600 hover:text-sky-600 underline">
                    Google Map
                  </a>
                  <button onClick={() => onOpenAppointment(branch.id)} className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs rounded-xl shadow-md">
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-sky-600 uppercase tracking-wider">Why Parents Trust Us</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
              Why Choose Nambiyappan Children's Hospital
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUsList.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-3">
                  <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h4 className="font-extrabold text-base text-slate-900">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. BOOK APPOINTMENT GLOBAL BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-sky-700 via-blue-700 to-indigo-800 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-2xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold">
            Ready to Schedule Your Child's Consultation?
          </h2>
          <p className="text-slate-200 text-xs sm:text-base max-w-xl mx-auto">
            Book online in 6 simple steps with instant SMS, WhatsApp, and email confirmation.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenAppointment()}
              className="px-8 py-4 bg-white hover:bg-sky-50 text-sky-800 font-extrabold text-sm sm:text-base rounded-2xl shadow-xl transition-all inline-flex items-center space-x-3 transform hover:scale-105"
            >
              <Calendar className="w-5 h-5 text-sky-600" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
