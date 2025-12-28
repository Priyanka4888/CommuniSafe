
import React from 'react';
import { EMERGENCY_CONTACTS } from '../constants';

const EmergencyContacts: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-3xl font-black text-gray-900">Emergency Support</h2>
        <p className="text-gray-500">Instant access to critical services and local help lines.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EMERGENCY_CONTACTS.map((contact, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-8 shadow-sm border border-transparent hover:border-red-100 hover:shadow-xl transition-all flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 text-2xl mb-6 group-hover:scale-110 transition-transform">
              <i className={`fa-solid ${contact.icon}`}></i>
            </div>
            <h3 className="text-xl font-black text-gray-900 mb-2">{contact.name}</h3>
            <p className="text-3xl font-black text-red-600 mb-6 font-mono tracking-tighter">{contact.number}</p>
            <a 
              href={`tel:${contact.number}`}
              className="w-full bg-gray-900 text-white font-black py-4 rounded-2xl hover:bg-red-600 transition-all flex items-center justify-center space-x-3"
            >
              <i className="fa-solid fa-phone"></i>
              <span>CALL NOW</span>
            </a>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 border-2 border-dashed border-amber-200 rounded-3xl p-8 text-center">
        <h3 className="text-xl font-black text-amber-800 mb-2">Are you in immediate danger?</h3>
        <p className="text-amber-700 max-w-2xl mx-auto mb-6">If you are witnessing a crime in progress or have a medical emergency, please call 911 immediately. This platform is for community coordination and non-life-threatening reporting.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="bg-white px-4 py-2 rounded-xl border border-amber-200 text-xs font-bold text-amber-800">
            GPS Location: 34.0522° N, 118.2437° W
          </div>
          <div className="bg-white px-4 py-2 rounded-xl border border-amber-200 text-xs font-bold text-amber-800">
            Network Status: Secured & Active
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyContacts;
