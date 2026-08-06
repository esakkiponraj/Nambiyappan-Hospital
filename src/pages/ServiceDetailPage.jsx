import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Calendar, 
  CheckCircle2, 
  HelpCircle, 
  UserCheck, 
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Stethoscope,
  ChevronRight
} from 'lucide-react';
import { servicesList } from '../data/servicesData';

const ServiceDetailPage = ({ onOpenAppointment }) => {
  const { slug } = useParams();
  const service = servicesList.find((s) => s.slug === slug) || servicesList[0];

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      
      {/* 1. HERO BANNER */}
      <section className="relative bg-gradient-to-r from-sky-900 via-blue-900 to-indigo-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-400/20 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="mb-6 flex items-center space-x-2 text-xs font-semibold text-sky-300">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-400">Services</span>
            <span>/</span>
            <span className="text-sky-200">{service.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-sky-500/20 backdrop-blur-md rounded-full border border-sky-400/30 text-sky-200 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                <span>Nambiyappan Children's Specialty</span>
              </span>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {service.shortDesc}
              </p>

              {/* BOOK APPOINTMENT BUTTON */}
              <div className="pt-2">
                <button
                  onClick={onOpenAppointment}
                  className="px-8 py-4 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-sky-500/30 hover:shadow-sky-500/50 transform hover:-translate-y-0.5 transition-all flex items-center space-x-3"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Appointment for {service.title}</span>
                </button>
              </div>
            </div>

            {/* 2. SERVICE IMAGE */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  className="w-full h-80 sm:h-96 object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center space-x-3 hidden sm:flex">
                <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-sky-600">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Pediatric Excellence</p>
                  <p className="text-[11px] text-slate-500">NABH Accredited Standards</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-16">
        
        {/* 3. ABOUT THE SERVICE */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-100 space-y-4">
          <div className="flex items-center space-x-2 text-sky-600 font-bold text-xs uppercase tracking-wider">
            <Stethoscope className="w-4 h-4" />
            <span>Overview & Medical Scope</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            About {service.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {service.about}
          </p>
        </section>

        {/* 4. TREATMENTS & 5. BENEFITS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Treatments */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-sky-600" />
              <span>Key Treatments & Procedures</span>
            </h3>
            <ul className="space-y-3">
              {service.treatments.map((treatment, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-sm text-slate-700">
                  <span className="w-6 h-6 bg-sky-100 text-sky-700 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{treatment}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="bg-gradient-to-br from-sky-50 to-blue-50/50 rounded-3xl p-8 shadow-sm border border-sky-100 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 border-b border-sky-200/60 pb-3 flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-sky-600" />
              <span>Clinical Benefits & Features</span>
            </h3>
            <ul className="space-y-3">
              {service.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* 6. DOCTORS */}
        <section className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">Expert Specialists</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Doctors Assigned to {service.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {service.doctors.map((doc, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex items-center space-x-4">
                <div className="w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-700 font-extrabold text-xl shrink-0">
                  <UserCheck className="w-8 h-8 text-sky-600" />
                </div>
                <div>
                  <h4 className="font-extrabold text-lg text-slate-900">{doc.name}</h4>
                  <p className="text-xs font-semibold text-sky-600">{doc.role}</p>
                  <p className="text-xs text-slate-500 mt-1">{doc.qualification} • {doc.experience}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-100 space-y-6">
          <div className="flex items-center space-x-2 text-sky-600 font-bold text-xs uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Common Questions About {service.title}
          </h2>

          <div className="space-y-4 pt-2">
            {service.faqs.map((faq, idx) => (
              <div key={idx} className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
                <h4 className="font-bold text-sm text-slate-800 flex items-start space-x-2">
                  <span className="text-sky-600">Q.</span>
                  <span>{faq.question}</span>
                </h4>
                <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. BOOK APPOINTMENT CTA BOX */}
        <section className="bg-gradient-to-r from-sky-700 via-blue-700 to-indigo-800 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-2xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold">
            Need Expert Pediatric Care for Your Child?
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto">
            Book an instant consultation with our senior specialists at Nambiyappan Children's Hospital.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenAppointment}
              className="px-8 py-4 bg-white hover:bg-sky-50 text-sky-800 font-extrabold text-sm rounded-2xl shadow-lg transition-all inline-flex items-center space-x-2"
            >
              <Calendar className="w-5 h-5 text-sky-600" />
              <span>Book Appointment Now</span>
            </button>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ServiceDetailPage;
