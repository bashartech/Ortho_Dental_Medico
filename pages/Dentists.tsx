
import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Award, Heart, Mail, Phone } from 'lucide-react';
import { DENTISTS, CLINIC_INFO } from '../constants';

const Dentists: React.FC = () => {
  return (
    <div className="bg-gray-50 pb-24">
      {/* Header */}
      <section className="bg-medical-navy py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold heading-font mb-4">Meet Our Specialist</h1>
          <p className="text-xl text-primary-300 max-w-2xl mx-auto">Expert care led by highly qualified and experienced professionals.</p>
        </div>
      </section>

      <section className="mt-[-80px]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {DENTISTS.map((dentist) => (
            <div key={dentist.id} className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-2/5 relative">
                  <img 
                    src={dentist.image} 
                    alt={dentist.name} 
                    className="w-full h-full object-cover min-h-[500px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-medical-navy/60 via-transparent to-transparent lg:hidden"></div>
                  <div className="absolute bottom-6 left-6 text-white lg:hidden">
                    <h2 className="text-3xl font-bold">{dentist.name}</h2>
                    <p className="text-primary-400 font-semibold">{dentist.role}</p>
                  </div>
                </div>
                <div className="lg:w-3/5 p-8 lg:p-16 space-y-8">
                  <div className="hidden lg:block">
                    <h2 className="text-4xl font-bold text-medical-navy heading-font mb-2">{dentist.name}</h2>
                    <p className="text-xl text-primary-600 font-bold">{dentist.role}</p>
                    <div className="w-20 h-1 bg-primary-600 mt-6"></div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 text-medical-navy">
                        <GraduationCap className="w-6 h-6 text-primary-600" />
                        <span className="font-bold">Qualifications</span>
                      </div>
                      <p className="text-gray-600 ml-9">{dentist.qualification}</p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 text-medical-navy">
                        <Award className="w-6 h-6 text-primary-600" />
                        <span className="font-bold">Focus</span>
                      </div>
                      <p className="text-gray-600 ml-9">{dentist.specialty}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-medical-navy">
                      <Heart className="w-6 h-6 text-primary-600" />
                      <span className="font-bold">Care Philosophy</span>
                    </div>
                    <p className="text-gray-600 ml-9 italic leading-relaxed">
                      "{dentist.philosophy}"
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-bold text-medical-navy">Expertise Summary</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {dentist.bio}
                    </p>
                  </div>

                  <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
                    <Link
                      to="/appointment"
                      className="flex-1 bg-primary-600 text-white text-center py-4 rounded-xl font-bold hover:bg-primary-700 shadow-lg shadow-primary-100 transition-all"
                    >
                      Book Consultation
                    </Link>
                    <div className="flex gap-4">
                      <a 
                        href={`tel:${CLINIC_INFO.phone}`}
                        className="w-14 h-14 border-2 border-gray-200 rounded-xl flex items-center justify-center text-medical-navy hover:bg-gray-50 transition-colors"
                      >
                        <Phone className="w-6 h-6" />
                      </a>
                      <a 
                        href={`mailto:${CLINIC_INFO.email}`}
                        className="w-14 h-14 border-2 border-gray-200 rounded-xl flex items-center justify-center text-medical-navy hover:bg-gray-50 transition-colors"
                      >
                        <Mail className="w-6 h-6" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recognition / Badges */}
      <section className="mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-200">
          <h3 className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-8">Professional Memberships</h3>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale">
            <span className="text-xl font-bold">Pakistan Medical & Dental Council</span>
            <span className="text-xl font-bold">Orthodontic Society</span>
            <span className="text-xl font-bold">Dental Health Foundation</span>
            <span className="text-xl font-bold">ISO 9001 Certified</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dentists;
