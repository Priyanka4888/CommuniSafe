
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import ProblemMap from '../components/ProblemMap';
import { ProblemReport } from '../types';

const CommunityMapPage: React.FC = () => {
  const { reports } = useData();
  const [selectedReport, setSelectedReport] = useState<ProblemReport | null>(null);

  const activeReports = reports.filter(r => r.status !== 'Resolved');

  return (
    <div className="space-y-6 h-[calc(100vh-120px)] flex flex-col animate-fadeIn">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-gray-900">Incident Heatmap</h2>
          <p className="text-gray-500">Geospatial view of all active neighborhood issues.</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
        <div className="lg:col-span-3 rounded-3xl overflow-hidden shadow-2xl shadow-blue-100 border relative">
          <ProblemMap 
            reports={activeReports} 
            height="100%" 
            onMarkerClick={(report) => setSelectedReport(report)}
          />
        </div>

        <div className="bg-white rounded-3xl border shadow-sm p-6 overflow-auto flex flex-col">
          <h3 className="font-black text-gray-900 mb-4 border-b pb-4">Issue Details</h3>
          
          {selectedReport ? (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-start justify-between">
                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${selectedReport.category === 'Safety' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                  {selectedReport.category}
                </span>
                <button onClick={() => setSelectedReport(null)} className="text-gray-400 hover:text-gray-600">
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>
              
              <h4 className="text-lg font-bold text-gray-900 leading-tight">{selectedReport.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{selectedReport.description}</p>
              
              <div className="space-y-3 pt-4">
                <div className="flex items-center space-x-3 text-xs font-bold">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-blue-500">
                    <i className="fa-solid fa-map-pin"></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-400 uppercase text-[8px] tracking-widest">Location</p>
                    <p className="text-gray-700 truncate">{selectedReport.location.address}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-xs font-bold">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-blue-500">
                    <i className="fa-solid fa-clock"></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-400 uppercase text-[8px] tracking-widest">Reported On</p>
                    <p className="text-gray-700">{new Date(selectedReport.createdAt).toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-xs font-bold">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-blue-500">
                    <i className="fa-solid fa-user-check"></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-400 uppercase text-[8px] tracking-widest">Reported By</p>
                    <p className="text-gray-700">{selectedReport.reporter}</p>
                  </div>
                </div>
              </div>

              <div className={`mt-4 p-4 rounded-2xl text-xs font-bold text-center
                ${selectedReport.status === 'Pending' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-blue-50 text-blue-700 border border-blue-100'}`}>
                Status: {selectedReport.status}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-400 py-10">
              <i className="fa-solid fa-hand-pointer text-4xl mb-4 opacity-10"></i>
              <p className="text-sm font-medium">Select a marker on the map to view detailed information.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunityMapPage;
