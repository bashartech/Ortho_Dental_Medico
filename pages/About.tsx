
import React from 'react';
import { Target, Users, ShieldCheck, HeartPulse } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-medical-navy py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold heading-font mb-4">About Dr. Zaid Ali Shah</h1>
          <p className="text-xl text-primary-300 max-w-2xl mx-auto">Providing Karachi with exceptional dental care for over a decade.</p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=2070" 
                  alt="Modern clinic interior" 
                  className="rounded-3xl shadow-xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-8 rounded-2xl hidden md:block">
                  <p className="text-4xl font-bold mb-1">10+</p>
                  <p className="text-sm uppercase tracking-wider font-semibold">Years of Practice</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-3xl font-bold text-medical-navy heading-font">Our Mission & Philosophy</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                At Dr. Zaid Ali Shah's Orthodontics & Dental Care, we believe that every patient deserves a smile they can be proud of. Our approach combines clinical excellence with a compassionate understanding of our patients' needs.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our clinic was founded on the principle that modern dentistry should be accessible, comfortable, and highly effective. We specialize in orthodontic treatments that do more than just straighten teeth—they improve overall oral function and self-esteem.
              </p>
              <div className="pt-4 grid grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <Target className="w-6 h-6 text-primary-600 mt-1" />
                  <div>
                    <h4 className="font-bold text-medical-navy">Our Vision</h4>
                    <p className="text-sm text-gray-500">To be Karachi's most trusted name in smile transformation.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Users className="w-6 h-6 text-primary-600 mt-1" />
                  <div>
                    <h4 className="font-bold text-medical-navy">Our Values</h4>
                    <p className="text-sm text-gray-500">Integrity, patient comfort, and continuous innovation.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-medical-navy heading-font mb-4">The Patient-First Philosophy</h2>
            <p className="text-gray-500 max-w-xl mx-auto">We've built our reputation on four key commitments to our patients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow">
              <ShieldCheck className="w-12 h-12 text-primary-600 mx-auto mb-6" />
              <h4 className="font-bold text-medical-navy mb-3">Absolute Hygiene</h4>
              <p className="text-sm text-gray-500">We maintain hospital-grade sterilization standards in every corner of our clinic.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow">
              <HeartPulse className="w-12 h-12 text-primary-600 mx-auto mb-6" />
              <h4 className="font-bold text-medical-navy mb-3">Painless Care</h4>
              <p className="text-sm text-gray-500">Advanced techniques and a gentle touch ensure your comfort throughout the treatment.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow">
              <Users className="w-12 h-12 text-primary-600 mx-auto mb-6" />
              <h4 className="font-bold text-medical-navy mb-3">Family Focused</h4>
              <p className="text-sm text-gray-500">From toddlers to seniors, we provide age-appropriate care for the entire family.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow">
              <Target className="w-12 h-12 text-primary-600 mx-auto mb-6" />
              <h4 className="font-bold text-medical-navy mb-3">Honest Pricing</h4>
              <p className="text-sm text-gray-500">No hidden costs. We provide clear, transparent treatment plans and pricing upfront.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
