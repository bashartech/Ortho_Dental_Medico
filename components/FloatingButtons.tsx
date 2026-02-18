
import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

const FloatingButtons: React.FC = () => {
  return (
    <>
      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${CLINIC_INFO.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110 md:bottom-6"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Mobile Sticky Call Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 flex md:hidden z-40 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <a
          href={`tel:${CLINIC_INFO.phone}`}
          className="flex-1 bg-primary-600 text-white flex items-center justify-center space-x-2 py-3 rounded-xl font-bold active:scale-95 transition-transform"
        >
          <Phone className="w-5 h-5" />
          <span>Call Now</span>
        </a>
        <a
          href="#/appointment"
          className="flex-1 ml-3 bg-medical-navy text-white flex items-center justify-center space-x-2 py-3 rounded-xl font-bold active:scale-95 transition-transform"
        >
          <span>Book Now</span>
        </a>
      </div>
    </>
  );
};

export default FloatingButtons;
