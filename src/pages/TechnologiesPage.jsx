import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Cpu, ChevronRight, ShieldCheck, Calendar } from 'lucide-react';
import { technologiesList } from '../data/technologiesData';

const TechnologiesPage = ({ onOpenAppointment }) => {
  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-slate-900 via-sky-950 to-blue-950 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-sky-500/20 rounded-full border border-sky-400/30 text-sky-200 text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-4 h-4 text-sky-400" />
            <span>Pediatric Technology & Equipment</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Advanced Medical Equipment & Machines
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Nambiyappan Children’s Hospital is powered by state-of-the-art diagnostic imaging, Level-III NICU incubators, silent MRI, low-dose CT, and advanced pediatric ventilators.
          </p>
        </div>
      </section>

      {/* TECHNOLOGIES GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologiesList.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 flex flex-col group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-sky-300 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  {item.category}
                </div>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/technologies/${item.slug}`}
                    className="text-xs font-extrabold text-sky-600 hover:text-sky-700 flex items-center space-x-1"
                  >
                    <span>View Specifications & Safety</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={onOpenAppointment}
                    className="p-2.5 bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white rounded-xl transition-colors"
                    title="Book Appointment"
                  >
                    <Calendar className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default TechnologiesPage;
