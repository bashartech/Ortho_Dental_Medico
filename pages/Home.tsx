
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, CheckCircle2, Star } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { SERVICES, TRUST_PILLARS, REVIEWS, DENTISTS, CLINIC_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-primary-50 via-white to-primary-100 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-600/5 -skew-x-12 hidden lg:block"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col lg:flex-row items-center relative z-10">
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-bold tracking-wide">
              <CheckCircle2 className="w-4 h-4" />
              <span>Certified Orthodontist in Karachi</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-medical-navy leading-tight heading-font">
              Perfect Your Smile With <span className="text-primary-600">Expert Care</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
              Experience world-class dental treatments led by Dr. Zaid Ali Shah. We combine modern technology with a gentle touch to give you the smile you've always dreamed of.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/appointment"
                className="bg-primary-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-primary-700 transition-all shadow-xl shadow-primary-200 flex items-center justify-center group"
              >
                Book Appointment
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="bg-white text-medical-navy border-2 border-gray-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-50 transition-all flex items-center justify-center"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call Now
              </a>
            </div>
            <div className="flex items-center space-x-4 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="Patient"
                    className="w-10 h-10 rounded-full border-2 border-white"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-500">
                <span className="font-bold text-gray-900">500+</span> Happy Patients this month
              </p>
            </div>
          </div>
          <div className="lg:w-1/2 mt-16 lg:mt-0 relative px-4 sm:px-0">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070"
                alt="Modern Dental Clinic"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden sm:block">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Star className="text-green-600 fill-current w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-medical-navy">4.9/5 Rating</p>
                  <p className="text-sm text-gray-500">Google Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary-600 font-bold tracking-widest uppercase text-sm mb-4">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-medical-navy heading-font">Professional Services For Your Smile</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => {
              const Icon = (LucideIcons as any)[service.icon];
              return (
                <div key={service.id} className="group bg-gray-50 p-8 rounded-3xl hover:bg-primary-600 transition-all duration-300 transform hover:-translate-y-2">
                  <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors">
                    <Icon className="w-8 h-8 text-primary-600 group-hover:text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-medical-navy mb-3 group-hover:text-white">{service.title}</h4>
                  <p className="text-gray-600 mb-6 group-hover:text-primary-50 transition-colors">
                    {service.description}
                  </p>
                  <Link to="/services" className="inline-flex items-center font-bold text-primary-600 group-hover:text-white">
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-medical-sage">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-primary-600 font-bold tracking-widest uppercase text-sm mb-4">High-Trust Clinic</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-medical-navy heading-font mb-8">Why Thousands Choose Dr. Zaid Ali Shah</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {TRUST_PILLARS.map((pillar, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="mb-4">{pillar.icon}</div>
                    <h4 className="font-bold text-medical-navy mb-2">{pillar.title}</h4>
                    <p className="text-sm text-gray-500">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=2070"
                alt="Dental equipment"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-600 rounded-full flex items-center justify-center text-white text-center p-4 border-8 border-white hidden md:flex">
                <span className="font-bold text-sm">10+ Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dentist Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-medical-navy rounded-[3rem] p-12 lg:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/10 rounded-full -mr-32 -mt-32"></div>
            <div className="lg:w-1/3 shrink-0">
              <img
                src={DENTISTS[0].image}
                alt={DENTISTS[0].name}
                className="w-full h-[450px] object-cover rounded-3xl border-4 border-primary-500/20"
              />
            </div>
            <div className="lg:w-2/3 text-white">
              <p className="text-primary-400 font-bold mb-4">Meet Our Specialist</p>
              <h3 className="text-4xl font-bold mb-2 heading-font">{DENTISTS[0].name}</h3>
              <p className="text-xl text-primary-200 mb-6 font-medium">{DENTISTS[0].qualification}</p>
              <div className="w-16 h-1 bg-primary-600 mb-8"></div>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed italic">
                "{DENTISTS[0].bio}"
              </p>
              <Link
                to="/dentists"
                className="inline-flex items-center bg-primary-600 text-white px-8 py-3 rounded-full font-bold hover:bg-primary-700 transition-colors"
              >
                View Full Profile
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-medical-navy heading-font">Patient Stories</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{review.comment}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center font-bold text-primary-700 mr-3">
                    {review.name.charAt(0)}
                  </div>
                  <span className="font-bold text-medical-navy">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl md:text-5xl font-bold mb-6 heading-font">Ready to Transform Your Smile?</h3>
              <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
                Schedule your consultation today and take the first step towards a healthier, more confident life.
              </p>
              <Link
                to="/appointment"
                className="bg-white text-primary-700 px-10 py-5 rounded-full text-lg font-extrabold hover:bg-primary-50 transition-all shadow-2xl inline-flex items-center"
              >
                Book Your Appointment Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
