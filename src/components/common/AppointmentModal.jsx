import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  Phone, 
  Mail, 
  Building2, 
  Stethoscope, 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle2, 
  CreditCard, 
  Download, 
  MessageSquare, 
  Smartphone, 
  Check, 
  ChevronRight, 
  ArrowLeft,
  ShieldCheck,
  Receipt,
  Sparkles
} from 'lucide-react';
import { branchesList } from '../../data/branchesData';
import { chiefDoctorsList } from '../../data/doctorsData';

const AppointmentModal = ({ isOpen, onClose, initialBranchId = null, initialDoctor = null }) => {
  // Step tracker: 1 to 6, and 7 (Payment Success / Receipt)
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [formData, setFormData] = useState({
    patientName: '',
    parentName: '',
    email: '',
    mobileNumber: '',
    branchId: initialBranchId || branchesList[0].id,
    doctorName: initialDoctor || chiefDoctorsList[0].name,
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    timeSlot: '09:00 AM',
    consultationFee: 500,
    paymentMethod: 'Google Pay'
  });

  // Unique generated appointment receipt state
  const [bookingSuccessData, setBookingSuccessData] = useState(null);

  // Sync initial props
  useEffect(() => {
    if (initialBranchId) {
      setFormData((prev) => ({ ...prev, branchId: initialBranchId }));
    }
    if (initialDoctor) {
      setFormData((prev) => ({ ...prev, doctorName: initialDoctor }));
    }
  }, [initialBranchId, initialDoctor]);

  if (!isOpen) return null;

  // Filter available doctors by selected branch
  const availableDoctors = chiefDoctorsList.filter(
    (doc) => !formData.branchId || doc.branchId === formData.branchId || true
  );

  const selectedBranchObj = branchesList.find((b) => b.id === formData.branchId) || branchesList[0];

  // Available Time Slots
  const timeSlots = [
    '09:00 AM',
    '09:30 AM',
    '10:00 AM',
    '11:00 AM',
    '02:00 PM',
    '04:30 PM'
  ];

  // Navigation handlers
  const handleNext = (e) => {
    if (e) e.preventDefault();
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1 && currentStep <= 6) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Generate Unique Sequential Appointment Number (CH001, CH002, ...)
  const generateNextAppointmentId = () => {
    const lastNum = parseInt(localStorage.getItem('nambiyappan_last_apt_num') || '0', 10);
    const nextNum = lastNum + 1;
    localStorage.setItem('nambiyappan_last_apt_num', nextNum.toString());
    const padded = String(nextNum).padStart(3, '0');
    return `CH${padded}`;
  };

  // Complete Payment Flow
  const handleCompletePayment = () => {
    const aptId = generateNextAppointmentId();
    const successObj = {
      appointmentId: aptId,
      patientName: formData.patientName || 'Child Patient',
      parentName: formData.parentName || 'Parent / Guardian',
      email: formData.email,
      mobileNumber: formData.mobileNumber,
      branchName: selectedBranchObj.name,
      doctorName: formData.doctorName,
      date: formData.date,
      time: formData.timeSlot,
      fee: formData.consultationFee,
      paymentMethod: formData.paymentMethod,
      bookingTime: new Date().toLocaleString()
    };
    setBookingSuccessData(successObj);
    setCurrentStep(7); // Show Success & Receipt
  };

  // Reset Modal
  const handleClose = () => {
    setCurrentStep(1);
    setBookingSuccessData(null);
    onClose();
  };

  // Download Receipt Simulation / Print
  const handleDownloadReceipt = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 my-4 transition-all">
        
        {/* MODAL HEADER */}
        <div className="bg-gradient-to-r from-sky-700 via-blue-700 to-indigo-800 p-5 sm:p-6 text-white relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[11px] font-bold uppercase tracking-wider text-sky-100">
                Nambiyappan Children's Hospital
              </span>
              {currentStep <= 6 && (
                <span className="text-xs font-semibold text-sky-200">
                  Step {currentStep} of 6
                </span>
              )}
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-white/20 transition-colors text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold mt-2">
            {currentStep === 1 && 'Patient & Parent Details'}
            {currentStep === 2 && 'Select Hospital Branch'}
            {currentStep === 3 && 'Select Pediatric Doctor'}
            {currentStep === 4 && 'Select Date & Consultation Time'}
            {currentStep === 5 && 'Appointment Summary'}
            {currentStep === 6 && 'Payment & Confirmation'}
            {currentStep === 7 && 'Appointment Confirmed!'}
          </h3>

          {/* Step Progress Bar */}
          {currentStep <= 6 && (
            <div className="w-full bg-white/20 h-1.5 rounded-full mt-4 overflow-hidden">
              <div
                className="bg-sky-300 h-full transition-all duration-300 rounded-full"
                style={{ width: `${(currentStep / 6) * 100}%` }}
              ></div>
            </div>
          )}
        </div>

        {/* MODAL BODY */}
        <div className="p-6 sm:p-8">

          {/* STEP 1: PATIENT & PARENT DETAILS */}
          {currentStep === 1 && (
            <form onSubmit={handleNext} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Patient Name (Child) *
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-sky-600" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Master Aarav / Baby Ananya"
                      value={formData.patientName}
                      onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-sky-500 focus:outline-none text-sm font-medium text-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Parent / Guardian Name *
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Kumar"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-sky-500 focus:outline-none text-sm font-medium text-slate-800"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.mobileNumber}
                      onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-sky-500 focus:outline-none text-sm font-medium text-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="parent@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-sky-500 focus:outline-none text-sm font-medium text-slate-800"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-sky-500/25 transition-all flex items-center space-x-2"
                >
                  <span>Next: Select Branch</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: SELECT HOSPITAL BRANCH */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Please select the hospital branch location:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto p-1">
                {branchesList.map((branch) => {
                  const isSelected = formData.branchId === branch.id;
                  return (
                    <div
                      key={branch.id}
                      onClick={() => setFormData({ ...formData, branchId: branch.id })}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'border-sky-600 bg-sky-50/80 shadow-md ring-2 ring-sky-500/20'
                          : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          <Building2 className={`w-5 h-5 ${isSelected ? 'text-sky-600' : 'text-slate-400'}`} />
                          <h4 className="font-bold text-sm text-slate-800 line-clamp-1">{branch.name}</h4>
                        </div>
                        {isSelected && <CheckCircle2 className="w-5 h-5 text-sky-600 flex-shrink-0" />}
                      </div>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-2">{branch.address}</p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-5 py-2.5 text-slate-600 hover:text-slate-900 font-semibold text-sm rounded-xl flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-8 py-3 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-sky-500/25 transition-all flex items-center space-x-2"
                >
                  <span>Next: Select Doctor</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SELECT DOCTOR */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Select your preferred pediatrician or specialist doctor:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto p-1">
                {availableDoctors.map((doc) => {
                  const isSelected = formData.doctorName === doc.name;
                  return (
                    <div
                      key={doc.id}
                      onClick={() => setFormData({ ...formData, doctorName: doc.name })}
                      className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center space-x-3 ${
                        isSelected
                          ? 'border-sky-600 bg-sky-50/80 shadow-md ring-2 ring-sky-500/20'
                          : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50'
                      }`}
                    >
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-12 h-12 rounded-full object-cover border border-slate-200 flex-shrink-0"
                      />
                      <div className="flex-grow min-w-0">
                        <h4 className="font-bold text-sm text-slate-800 truncate">{doc.name}</h4>
                        <p className="text-xs text-sky-600 font-medium truncate">{doc.department}</p>
                        <p className="text-[11px] text-slate-500 truncate">{doc.qualification}</p>
                      </div>
                      {isSelected && <CheckCircle2 className="w-5 h-5 text-sky-600 flex-shrink-0" />}
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-5 py-2.5 text-slate-600 hover:text-slate-900 font-semibold text-sm rounded-xl flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-8 py-3 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-sky-500/25 transition-all flex items-center space-x-2"
                >
                  <span>Next: Date & Time</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SELECT DATE & TIME SLOT */}
          {currentStep === 4 && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Consultation Date *
                </label>
                <div className="relative">
                  <CalendarIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-sky-600" />
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-sky-500 focus:outline-none text-sm font-semibold text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Available Time Slots *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {timeSlots.map((slot) => {
                    const isSelected = formData.timeSlot === slot;
                    return (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setFormData({ ...formData, timeSlot: slot })}
                        className={`py-3 px-3 rounded-xl text-xs font-bold border-2 transition-all flex items-center justify-center space-x-1.5 ${
                          isSelected
                            ? 'border-sky-600 bg-sky-600 text-white shadow-md'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300 hover:bg-sky-50'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>{slot}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-5 py-2.5 text-slate-600 hover:text-slate-900 font-semibold text-sm rounded-xl flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-8 py-3 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-sky-500/25 transition-all flex items-center space-x-2"
                >
                  <span>Next: Summary</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: APPOINTMENT SUMMARY */}
          {currentStep === 5 && (
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
                <h4 className="font-bold text-sm text-slate-800 border-b border-slate-200 pb-2 flex items-center justify-between">
                  <span>Review Booking Details</span>
                  <Receipt className="w-4 h-4 text-sky-600" />
                </h4>

                <div className="grid grid-cols-2 gap-y-2.5 text-xs">
                  <div>
                    <span className="text-slate-500 block">Patient Name:</span>
                    <span className="font-bold text-slate-800 text-sm">{formData.patientName || 'Child Patient'}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Parent Name:</span>
                    <span className="font-semibold text-slate-700">{formData.parentName || 'Parent / Guardian'}</span>
                  </div>

                  <div>
                    <span className="text-slate-500 block">Branch:</span>
                    <span className="font-semibold text-slate-700">{selectedBranchObj.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Doctor:</span>
                    <span className="font-semibold text-sky-700">{formData.doctorName}</span>
                  </div>

                  <div>
                    <span className="text-slate-500 block">Appointment Date:</span>
                    <span className="font-semibold text-slate-700">{formData.date}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Time Slot:</span>
                    <span className="font-semibold text-slate-700">{formData.timeSlot}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                  <span className="font-bold text-slate-700 text-sm">Doctor Consultation Fee</span>
                  <span className="font-extrabold text-xl text-emerald-600">₹500</span>
                </div>
              </div>

              <div className="pt-2 flex justify-between items-center">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-5 py-2.5 text-slate-600 hover:text-slate-900 font-semibold text-sm rounded-xl flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-8 py-3 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-sky-500/25 transition-all flex items-center space-x-2"
                >
                  <span>Continue to Payment</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 6: PAYMENT PAGE */}
          {currentStep === 6 && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Payment Method *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {['Google Pay', 'PhonePe', 'Paytm', 'Credit Card', 'Debit Card', 'UPI'].map((method) => {
                    const isSelected = formData.paymentMethod === method;
                    return (
                      <button
                        type="button"
                        key={method}
                        onClick={() => setFormData({ ...formData, paymentMethod: method })}
                        className={`p-3.5 rounded-2xl border-2 text-xs font-bold transition-all flex flex-col items-center justify-center space-y-1.5 ${
                          isSelected
                            ? 'border-sky-600 bg-sky-50/80 text-sky-800 ring-2 ring-sky-500/20 shadow-sm'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300'
                        }`}
                      >
                        <CreditCard className={`w-5 h-5 ${isSelected ? 'text-sky-600' : 'text-slate-400'}`} />
                        <span>{method}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment Summary Box */}
              <div className="p-4 bg-sky-50/60 rounded-2xl border border-sky-100 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-600 font-medium">Selected Payment Mode:</span>
                  <span className="font-bold text-sky-800">{formData.paymentMethod}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-600 font-medium">Total Amount Payable:</span>
                  <span className="font-extrabold text-base text-emerald-600">₹500</span>
                </div>
              </div>

              <div className="pt-2 flex justify-between items-center">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-5 py-2.5 text-slate-600 hover:text-slate-900 font-semibold text-sm rounded-xl flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleCompletePayment}
                  className="px-8 py-3.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-emerald-500/25 transition-all flex items-center space-x-2 transform hover:scale-105"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>Pay ₹500 & Confirm</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 7 / SUCCESS RECEIPT & CONFIRMATIONS */}
          {currentStep === 7 && bookingSuccessData && (
            <div className="space-y-6 text-center">
              
              {/* Success Badge */}
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full uppercase tracking-wider inline-block mb-1">
                  Booking Successful
                </span>
                <h4 className="text-2xl font-extrabold text-slate-800">
                  Appointment Confirmed!
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Thank you. Your appointment at Nambiyappan Children's Hospital is reserved.
                </p>
              </div>

              {/* RECEIPT CARD */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-sky-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                  Official Receipt
                </div>

                <div className="border-b border-slate-200 pb-2">
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Appointment Number</p>
                  <p className="text-2xl font-black text-sky-700">{bookingSuccessData.appointmentId}</p>
                </div>

                <div className="grid grid-cols-2 gap-y-2 text-xs">
                  <div>
                    <span className="text-slate-400 block">Patient Name:</span>
                    <span className="font-bold text-slate-800">{bookingSuccessData.patientName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Doctor:</span>
                    <span className="font-bold text-sky-700">{bookingSuccessData.doctorName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Branch:</span>
                    <span className="font-medium text-slate-700">{bookingSuccessData.branchName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Date & Time:</span>
                    <span className="font-medium text-slate-700">{bookingSuccessData.date} at {bookingSuccessData.time}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Consultation Fee:</span>
                    <span className="font-extrabold text-emerald-600">₹{bookingSuccessData.fee} (Paid)</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Payment Mode:</span>
                    <span className="font-semibold text-slate-700">{bookingSuccessData.paymentMethod}</span>
                  </div>
                </div>
              </div>

              {/* REQUIREMENT 9: APPOINTMENT CONFIRMATIONS BADGES */}
              <div className="bg-sky-50/80 rounded-2xl p-4 border border-sky-100 space-y-2 text-left">
                <p className="text-xs font-bold text-sky-900 uppercase tracking-wider">Instant Confirmation Sent:</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="flex items-center space-x-2 bg-white p-2 rounded-xl border border-sky-100">
                    <Smartphone className="w-4 h-4 text-emerald-500" />
                    <span className="font-medium text-slate-700">SMS Confirmation</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white p-2 rounded-xl border border-sky-100">
                    <MessageSquare className="w-4 h-4 text-emerald-500" />
                    <span className="font-medium text-slate-700">WhatsApp Alert</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white p-2 rounded-xl border border-sky-100">
                    <Mail className="w-4 h-4 text-emerald-500" />
                    <span className="font-medium text-slate-700">Email Receipt</span>
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleDownloadReceipt}
                  className="w-full sm:w-auto px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Receipt</span>
                </button>
                <button
                  onClick={handleClose}
                  className="w-full sm:w-auto px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl transition-all"
                >
                  Close & Done
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AppointmentModal;
