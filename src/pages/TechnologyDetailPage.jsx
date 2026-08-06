import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Calendar, 
  CheckCircle2, 
  ShieldCheck, 
  Cpu, 
  Info, 
  ArrowLeft,
  Sparkles,
  Activity
} from 'lucide-react';
import { technologiesList } from '../data/technologiesData';

const TechnologyDetailPage = ({ onOpenAppointment }) => {
  const { slug } = useParams();
  const tech = technologiesList.find((t) => t.slug === slug) || technologiesList[0];

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      
      {/* HERO BANNER */}
      <section className="bg-gradient-to-r from-slate-900 via-sky-950 to-blue-950 text-white py-14 lg:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center space-x-2 text-xs font-semibold text-sky-300">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/technologies" className="hover:text-white transition-colors">Technologies</Link>
            <span>/</span>
            <span className="text-sky-200">{tech.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <span className="px-3.5 py-1 bg-sky-500/20 rounded-full border border-sky-400/30 text-sky-200 text-xs font-extrabold uppercase tracking-wider inline-block">
                {tech.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {tech.name}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {tech.description}
              </p>

              <div className="pt-2">
                <button
                  onClick={onOpenAppointment}
                  className="px-8 py-3.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-sky-500/30 transition-all flex items-center space-x-2"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Appointment for Scanning / Diagnostic Test</span>
                </button>
              </div>
            </div>

            {/* MACHINE IMAGE */}
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
              <img
                src={tech.image}
                alt={tech.name}
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT SECTIONS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        
        {/* FEATURES & BENEFITS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Key Features */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3 flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-sky-600" />
              <span>Key Technical Features</span>
            </h3>
            <ul className="space-y-3">
              {tech.features.map((feat, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical Benefits */}
          <div className="bg-gradient-to-br from-sky-50 to-blue-50/50 rounded-3xl p-8 shadow-sm border border-sky-100 space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900 border-b border-sky-200/60 pb-3 flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-sky-600" />
              <span>Patient & Parent Benefits</span>
            </h3>
            <ul className="space-y-3">
              {tech.benefits.map((ben, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{ben}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* USAGE & SAFETY INFORMATION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Machine Usage */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
              <Activity className="w-5 h-5 text-sky-600" />
              <span>Clinical Indications & Usage</span>
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              {tech.usage}
            </p>
          </div>

          {/* Safety Information */}
          <div className="bg-emerald-50/60 rounded-3xl p-8 shadow-sm border border-emerald-100 space-y-4">
            <h3 className="text-xl font-extrabold text-emerald-900 flex items-center space-x-2 border-b border-emerald-200/60 pb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Safety & Radiation Information</span>
            </h3>
            <p className="text-emerald-800 text-xs sm:text-sm leading-relaxed font-medium">
              {tech.safetyInfo}
            </p>
          </div>

        </div>

        {/* BOOK APPOINTMENT CTA */}
        <div className="bg-gradient-to-r from-sky-700 to-blue-800 rounded-3xl p-8 sm:p-10 text-white text-center space-y-4 shadow-xl">
          <h3 className="text-2xl font-extrabold">
            Schedule Diagnostic Imaging or Test
          </h3>
          <p className="text-slate-200 text-xs sm:text-sm max-w-lg mx-auto">
            Get your child scanned on our advanced, child-friendly diagnostic equipment.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenAppointment}
              className="px-8 py-3.5 bg-white hover:bg-sky-50 text-sky-800 font-extrabold text-xs sm:text-sm rounded-2xl shadow-lg transition-all inline-flex items-center space-x-2"
            >
              <Calendar className="w-5 h-5 text-sky-600" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TechnologyDetailPage;
