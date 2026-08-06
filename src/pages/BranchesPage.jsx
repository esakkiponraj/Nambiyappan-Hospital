import React from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ExternalLink, 
  Calendar, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { branchesList } from '../data/branchesData';

const BranchesPage = ({ onOpenAppointment }) => {
  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-slate-900 via-sky-950 to-blue-950 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-sky-500/20 rounded-full border border-sky-400/30 text-sky-200 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-4 h-4 text-sky-400" />
            <span>Nambiyappan Hospital Network</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Hospital Branches
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Locate your nearest Nambiyappan Children’s Hospital branch for expert pediatric outpatient consultations, 24/7 NICU emergency care, and child health screening.
          </p>
        </div>
      </section>

      {/* BRANCHES GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {branchesList.map((branch) => (
            <div
              key={branch.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 flex flex-col group hover:shadow-2xl transition-all duration-300"
            >
              {/* Branch Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={branch.image}
                  alt={branch.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider">
                  {branch.tagline}
                </div>
              </div>

              {/* Branch Details */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors">
                    {branch.name}
                  </h3>

                  <div className="space-y-2.5 text-xs sm:text-sm">
                    {/* Address */}
                    <div className="flex items-start space-x-3 text-slate-600">
                      <MapPin className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                      <span>{branch.address}</span>
                    </div>

                    {/* Mobile Number */}
                    <div className="flex items-center space-x-3 text-slate-700 font-bold">
                      <Phone className="w-5 h-5 text-sky-600 shrink-0" />
                      <a href={`tel:${branch.mobile}`} className="hover:text-sky-600 transition-colors">
                        {branch.mobile}
                      </a>
                      <span className="text-slate-400 font-normal">({branch.altPhone})</span>
                    </div>

                    {/* Hours */}
                    <div className="flex items-start space-x-3 text-slate-600">
                      <Clock className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                      <span>{branch.hours}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {branch.features.map((feat, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-sky-50 text-sky-800 text-[11px] font-semibold rounded-lg border border-sky-100"
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* ACTION BUTTONS: Google Map & Book Appointment */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
                  
                  {/* Google Map Button */}
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-1/2 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-2xl transition-all flex items-center justify-center space-x-2 border border-slate-200"
                  >
                    <ExternalLink className="w-4 h-4 text-sky-600" />
                    <span>Google Map</span>
                  </a>

                  {/* Book Appointment Button */}
                  <button
                    onClick={() => onOpenAppointment(branch.id)}
                    className="w-full sm:w-1/2 py-3 px-4 bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white font-extrabold text-xs rounded-2xl shadow-md shadow-sky-500/20 transition-all flex items-center justify-center space-x-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Appointment</span>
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

export default BranchesPage;
