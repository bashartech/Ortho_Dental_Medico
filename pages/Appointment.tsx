
import React, { useState } from 'react';
import { Calendar, Phone, Mail, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { AppointmentFormData } from '../types';
import { SERVICES, CLINIC_INFO } from '../constants';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const Appointment: React.FC = () => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phone: '',
    email: '',
    preferredDate: '',
    message: '',
    service: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<AppointmentFormData>>({});

  const validate = () => {
    const newErrors: Partial<AppointmentFormData> = {};
    if (!formData.fullName) newErrors.fullName = 'Full Name is required';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';

    if (!formData.preferredDate) newErrors.preferredDate = 'Date is required';
    else {
      const selectedDate = new Date(formData.preferredDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) newErrors.preferredDate = 'Date cannot be in the past';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formData, EMAILJS_PUBLIC_KEY);
      setStatus('success');
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        preferredDate: '',
        message: '',
        service: ''
      });
    } catch (err) {
      console.error('EmailJS Error:', err);
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name as keyof AppointmentFormData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50">
        <div className="max-w-md w-full bg-white p-12 rounded-[2.5rem] shadow-xl text-center space-y-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-medical-navy heading-font">Appointment Requested!</h2>
          <p className="text-gray-600 leading-relaxed">
            Thank you for choosing Dr. Zaid Ali Shah. Our team will contact you shortly on <b>{formData.phone || 'your phone number'}</b> to confirm your appointment time.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="w-full bg-primary-600 text-white py-4 rounded-xl font-bold hover:bg-primary-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 pb-24">
      {/* Header */}
      <section className="bg-primary-600 py-16 text-white text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold heading-font mb-2">Book Your Visit</h1>
          <p className="text-primary-100">Take the first step towards your perfect smile.</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-[-40px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info Side */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-medical-navy text-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-xl font-bold mb-6">Working Hours</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex justify-between border-b border-gray-700 pb-2">
                  <span>Mon - Fri</span>
                  <span className="text-primary-400">11:00 AM - 9:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-gray-700 pb-2">
                  <span>Saturday</span>
                  <span className="text-primary-400">11:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-red-400">Closed</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-medical-navy mb-6">Contact Details</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-primary-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Call Us</p>
                    <p className="font-bold text-medical-navy">{CLINIC_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-primary-600 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Email Us</p>
                    <p className="font-bold text-medical-navy">{CLINIC_INFO.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 lg:p-12 rounded-[2.5rem] shadow-xl">
              <h3 className="text-2xl font-bold text-medical-navy mb-8 heading-font">Appointment Form</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Ali Ahmed"
                      className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all ${
                        errors.fullName ? 'border-red-300 bg-red-50' : 'border-gray-100 focus:border-primary-500 bg-gray-50'
                      }`}
                    />
                    {errors.fullName && <p className="mt-1 text-sm text-red-500 flex items-center"><AlertCircle className="w-3 h-3 mr-1" /> {errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+92 300 1234567"
                      className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all ${
                        errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-100 focus:border-primary-500 bg-gray-50'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-sm text-red-500 flex items-center"><AlertCircle className="w-3 h-3 mr-1" /> {errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all ${
                        errors.email ? 'border-red-300 bg-red-50' : 'border-gray-100 focus:border-primary-500 bg-gray-50'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-500 flex items-center"><AlertCircle className="w-3 h-3 mr-1" /> {errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Date *</label>
                    <div className="relative">
                      <input
                        type="date"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all ${
                          errors.preferredDate ? 'border-red-300 bg-red-50' : 'border-gray-100 focus:border-primary-500 bg-gray-50'
                        }`}
                      />
                      <Calendar className="absolute right-4 top-3.5 text-gray-400 w-5 h-5 pointer-events-none" />
                    </div>
                    {errors.preferredDate && <p className="mt-1 text-sm text-red-500 flex items-center"><AlertCircle className="w-3 h-3 mr-1" /> {errors.preferredDate}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Service (Optional)</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary-500 bg-gray-50 outline-none transition-all"
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Message (Optional)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your concern..."
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary-500 bg-gray-50 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-center text-sm">
                    <AlertCircle className="w-5 h-5 mr-2" />
                    Oops! Something went wrong. Please try again or call us.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-primary-600 text-white py-5 rounded-2xl font-extrabold text-lg hover:bg-primary-700 transition-all flex items-center justify-center disabled:opacity-70 shadow-xl shadow-primary-100"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                      Sending Request...
                    </>
                  ) : (
                    'Confirm Appointment Request'
                  )}
                </button>
                <p className="text-center text-xs text-gray-400">
                  By clicking submit, you agree to our privacy policy and terms of service. We use Google reCAPTCHA to protect our site from spam.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;
