
import React from 'react';
import { useData } from '../context/DataContext';

const AlertsPage: React.FC = () => {
  const { alerts } = useData();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-3xl font-black text-gray-900">Live Safety Alerts</h2>
        <p className="text-gray-600 font-medium">Real-time critical updates from community leads and official sources.</p>
      </div>

      <div className="space-y-4">
        {alerts.length === 0 ? (
          <div className="py-20 text-center text-gray-500 font-medium bg-white rounded-3xl border-2 border-dashed border-gray-200">
            All clear! No active alerts in your neighborhood.
          </div>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className={`bg-white rounded-3xl p-6 shadow-sm border-l-[10px] transition-all hover:shadow-md ${alert.severity === 'High' ? 'border-red-600' : alert.severity === 'Medium' ? 'border-amber-500' : 'border-blue-500'}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${alert.severity === 'High' ? 'bg-red-50 text-red-600' : alert.severity === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                    <i className={`fa-solid ${alert.severity === 'High' ? 'fa-triangle-exclamation' : 'fa-info-circle'}`}></i>
                  </div>
                  <div>
                    <div className="flex items-center space-x-3 mb-1">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${alert.severity === 'High' ? 'bg-red-600 text-white' : 'bg-amber-100 text-amber-700'}`}>
                        {alert.severity} PRIORITY
                      </span>
                      <span className="text-[10px] font-black uppercase text-gray-600 font-bold">
                        {new Date(alert.timestamp).toLocaleDateString()} • {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xl font-bold text-gray-900 leading-tight">{alert.message}</p>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-blue-600 p-2 transition-colors">
                  <i className="fa-solid fa-share-nodes text-lg"></i>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="bg-blue-50 rounded-3xl p-8 border-2 border-blue-100 shadow-sm">
        <h3 className="text-2xl font-black text-blue-900 mb-2">Urgent SMS Alerts</h3>
        <p className="text-blue-800 font-bold mb-6">Stay informed even when offline. Get critical neighborhood alerts sent directly to your phone.</p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 space-y-2">
            <label className="text-xs font-black text-blue-900 uppercase tracking-widest ml-1">Phone Number</label>
            <input 
              type="tel" 
              placeholder="e.g. +1 (555) 000-0000" 
              className="w-full px-6 py-4 rounded-2xl border-2 border-gray-300 bg-white text-gray-900 font-black placeholder:text-gray-500 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
            />
          </div>
          <div className="sm:self-end">
            <button className="w-full bg-blue-600 text-white font-black px-10 py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 whitespace-nowrap">
              SUBSCRIBE NOW
            </button>
          </div>
        </div>
        <p className="mt-6 text-xs text-blue-800/60 font-black uppercase tracking-tighter">By subscribing, you agree to receive urgent safety notifications via SMS. Standard carrier rates may apply. You can opt-out at any time.</p>
      </div>
    </div>
  );
};

export default AlertsPage;
