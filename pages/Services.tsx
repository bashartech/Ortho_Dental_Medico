
import React from 'react';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-primary-600 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold heading-font mb-4">Our Comprehensive Services</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">Specialized treatments for every dental need, from routine checkups to complex orthodontic surgery.</p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {SERVICES.map((service, index) => {
              const Icon = (LucideIcons as any)[service.icon];
              const isEven = index % 2 === 0;
              return (
                <div key={service.id} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16`}>
                  <div className="lg:w-1/2">
                    <div className="relative rounded-[2rem] overflow-hidden group">
                      <img 
                        src={`https://picsum.photos/seed/${service.id}/800/600`} 
                        alt={service.title} 
                        className="w-full h-auto shadow-xl group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-medical-navy/40 to-transparent"></div>
                    </div>
                  </div>
                  <div className="lg:w-1/2 space-y-6">
                    <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center">
                      <Icon className="w-8 h-8 text-primary-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-medical-navy heading-font">{service.title}</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {service.longDescription || service.description}
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-center text-gray-700">
                        <LucideIcons.CheckCircle2 className="w-5 h-5 text-primary-600 mr-3" />
                        <span>Professional consultation included</span>
                      </li>
                      <li className="flex items-center text-gray-700">
                        <LucideIcons.CheckCircle2 className="w-5 h-5 text-primary-600 mr-3" />
                        <span>State-of-the-art diagnostic imaging</span>
                      </li>
                      <li className="flex items-center text-gray-700">
                        <LucideIcons.CheckCircle2 className="w-5 h-5 text-primary-600 mr-3" />
                        <span>Personalized follow-up care plan</span>
                      </li>
                    </ul>
                    <div className="pt-6">
                      <Link
                        to="/appointment"
                        className="inline-flex items-center bg-primary-600 text-white px-8 py-3 rounded-full font-bold hover:bg-primary-700 shadow-lg shadow-primary-100 transition-all"
                      >
                        Book Appointment
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Short */}
      <section className="py-24 bg-medical-sage">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-medical-navy heading-font">Common Questions</h2>
          </div>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h4 className="font-bold text-lg text-medical-navy mb-2">How long does orthodontic treatment take?</h4>
              <p className="text-gray-600">Typically, braces are worn for 12 to 24 months, depending on the complexity of the case. Dr. Zaid will provide a precise timeline during your initial consultation.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h4 className="font-bold text-lg text-medical-navy mb-2">Are payment plans available?</h4>
              <p className="text-gray-600">Yes, we offer flexible installment plans for long-term treatments like braces and dental implants to ensure quality care is affordable.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h4 className="font-bold text-lg text-medical-navy mb-2">Do you treat emergency cases on weekends?</h4>
              <p className="text-gray-600">Our clinic is open Monday through Saturday. For urgent needs outside these hours, please call our emergency line for guidance.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
