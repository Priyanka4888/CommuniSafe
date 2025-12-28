
import React from 'react';
import { useData } from '../context/DataContext';
import ProblemMap from '../components/ProblemMap';

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { reports, posts, alerts } = useData();

  const activeReports = reports.filter(r => r.status !== 'Resolved');
  const resolvedCount = reports.filter(r => r.status === 'Resolved').length;

  const stats = [
    { label: 'Active Issues', value: activeReports.length, color: 'text-red-600', bg: 'bg-red-50', icon: 'fa-circle-exclamation' },
    { label: 'Community Posts', value: posts.length, color: 'text-blue-600', bg: 'bg-blue-50', icon: 'fa-comments' },
    { label: 'Live Alerts', value: alerts.length, color: 'text-amber-600', bg: 'bg-amber-50', icon: 'fa-bell' },
    { label: 'Issues Resolved', value: resolvedCount, color: 'text-green-600', bg: 'bg-green-50', icon: 'fa-check-double' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-extrabold text-gray-900">Welcome to CommuniSafe</h2>
        <p className="text-gray-500 mt-1">Together we build a safer and stronger neighborhood.</p>
      </header>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className={`${stat.bg} p-6 rounded-2xl border border-transparent hover:border-white shadow-sm transition-all`}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{stat.label}</p>
                <p className={`text-3xl font-black mt-2 ${stat.color}`}>{stat.value}</p>
              </div>
              <div className={`${stat.color} opacity-40 text-2xl`}>
                <i className={`fa-solid ${stat.icon}`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Map Preview */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">Neighborhood Map</h3>
            <button onClick={() => onNavigate('map')} className="text-sm font-bold text-blue-600 hover:underline">
              View Full Map
            </button>
          </div>
          <ProblemMap reports={activeReports} height="350px" />
        </div>

        {/* Live Alerts Feed */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">Recent Alerts</h3>
            <button onClick={() => onNavigate('alerts')} className="text-sm font-bold text-blue-600 hover:underline">
              All Alerts
            </button>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
            {alerts.slice(0, 3).map((alert, idx) => (
              <div key={alert.id} className={`p-4 ${idx !== 2 ? 'border-b' : ''} flex gap-4 hover:bg-gray-50 transition-colors cursor-pointer`}>
                <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${alert.severity === 'High' ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`} />
                <div>
                  <p className="text-sm text-gray-800 leading-snug">{alert.message}</p>
                  <p className="text-[10px] text-gray-400 mt-1 font-bold uppercase tracking-widest">
                    {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={() => onNavigate('emergency')}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-red-200 transition-all flex items-center justify-center space-x-3"
          >
            <i className="fa-solid fa-phone-volume animate-bounce"></i>
            <span>EMERGENCY ASSISTANCE</span>
          </button>
        </div>
      </div>

      {/* Action Shortcuts */}
      <section className="bg-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-200">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-black italic">SEE SOMETHING, SAY SOMETHING.</h3>
            <p className="text-blue-100 mt-2 max-w-md">Reporting hazards and suspicious activities keeps our streets safe for our families and children.</p>
          </div>
          <button 
            onClick={() => onNavigate('reports')}
            className="bg-white text-blue-600 font-black px-8 py-4 rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:scale-105"
          >
            REPORT A PROBLEM
          </button>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
