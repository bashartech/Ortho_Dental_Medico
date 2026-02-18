
import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-medical-navy py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold heading-font mb-4">Get In Touch</h1>
          <p className="text-xl text-primary-300 max-w-2xl mx-auto">Have a question? We're here to help you smile brighter.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-medical-navy heading-font mb-6">Contact Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary-600 mb-4">
                      <Phone className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-medical-navy mb-1">Phone</h4>
                    <p className="text-gray-600">{CLINIC_INFO.phone}</p>
                    <a href={`tel:${CLINIC_INFO.phone}`} className="text-primary-600 text-sm font-bold mt-2 block">Call Now</a>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary-600 mb-4">
                      <Mail className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-medical-navy mb-1">Email</h4>
                    <p className="text-gray-600">{CLINIC_INFO.email}</p>
                    <a href={`mailto:${CLINIC_INFO.email}`} className="text-primary-600 text-sm font-bold mt-2 block">Email Us</a>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 col-span-1 md:col-span-2">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary-600 mb-4">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-medical-navy mb-1">Location</h4>
                    <p className="text-gray-600">{CLINIC_INFO.address}</p>
                    <a href="#" className="text-primary-600 text-sm font-bold mt-2 block">Get Directions</a>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-medical-navy heading-font mb-6">Connect With Us</h2>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href={`https://wa.me/${CLINIC_INFO.whatsapp}`}
                    className="flex items-center space-x-3 bg-green-500 text-white px-6 py-3 rounded-full font-bold hover:bg-green-600 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>WhatsApp</span>
                  </a>
                  <a 
                    href={CLINIC_INFO.facebook}
                    className="flex items-center space-x-3 bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                    <span>Facebook</span>
                  </a>
                  <a 
                    href="#"
                    className="flex items-center space-x-3 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-bold hover:opacity-90 transition-opacity"
                  >
                    <Instagram className="w-5 h-5" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>

              <div className="bg-medical-navy text-white p-8 rounded-3xl">
                <div className="flex items-center space-x-4 mb-4">
                  <Clock className="w-6 h-6 text-primary-400" />
                  <h3 className="text-xl font-bold">Clinic Hours</h3>
                </div>
                <div className="space-y-3 text-gray-300">
                  <p className="flex justify-between"><span>Monday - Friday</span> <span>11:00 AM - 9:00 PM</span></p>
                  <p className="flex justify-between"><span>Saturday</span> <span>11:00 AM - 6:00 PM</span></p>
                  <p className="flex justify-between"><span className="text-red-400">Sunday</span> <span>Closed</span></p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-full min-h-[500px] bg-gray-100 rounded-[2.5rem] overflow-hidden relative border-4 border-gray-50 shadow-inner">
              <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-400 p-8 text-center">
                <MapPin className="w-16 h-16 mb-4 text-gray-300" />
                <p className="text-lg font-bold mb-2">Google Maps Placeholder</p>
                <p className="max-w-xs">{CLINIC_INFO.address}</p>
                <div className="mt-8 bg-white p-4 rounded-xl shadow-md text-medical-navy font-bold">
                  Loading Interactive Map...
                </div>
              </div>
              {/* This would be an iframe in a production environment */}
              <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/karachi-map/800/1000')] bg-cover opacity-20 pointer-events-none grayscale"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
