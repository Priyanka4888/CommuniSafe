
import React from 'react';
import { ProblemReport } from '../types';

interface ProblemMapProps {
  reports: ProblemReport[];
  onMarkerClick?: (report: ProblemReport) => void;
  height?: string;
  interactive?: boolean;
}

const ProblemMap: React.FC<ProblemMapProps> = ({ reports, onMarkerClick, height = "400px", interactive = true }) => {
  // Simplified logic to represent a map. 
  // In a real app, use Google Maps API or Leaflet.
  // This visualizes the spatial distribution logic.
  
  return (
    <div className="relative bg-blue-50 border-2 border-dashed border-blue-200 rounded-xl overflow-hidden group" style={{ height }}>
      {/* Simulation Background - Neighborhood Grid */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      {/* Map Labels */}
      <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-3 py-1 rounded text-xs font-bold text-blue-800 shadow-sm border border-blue-100">
        <i className="fa-solid fa-map mr-2"></i> NEIGHBORHOOD SECTOR 4
      </div>

      <div className="absolute bottom-4 left-4 bg-white/90 p-2 rounded shadow text-[10px] space-y-1">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-red-500" /> <span>High Priority</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-amber-500" /> <span>Medium Priority</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-green-500" /> <span>Resolved</span>
        </div>
      </div>

      {/* Pins Representation */}
      <div className="relative w-full h-full p-12">
        {reports.map((report, idx) => {
          // Calculate a deterministic visual position based on its coordinates
          // This is a simulation for a prototype
          const left = `${((report.location.lng + 118.25) * 1000) % 80 + 10}%`;
          const top = `${((report.location.lat - 34.04) * 1000) % 80 + 10}%`;
          
          const colorClass = report.status === 'Resolved' ? 'bg-green-500' : 
                             report.category === 'Safety' ? 'bg-red-500' : 'bg-blue-600';

          return (
            <button
              key={report.id}
              onClick={() => onMarkerClick?.(report)}
              className={`absolute transition-all hover:scale-125 hover:z-10 group cursor-pointer`}
              style={{ left, top }}
              title={report.title}
            >
              <div className={`relative ${colorClass} text-white p-2 rounded-full shadow-lg ring-2 ring-white`}>
                <i className={`fa-solid ${report.category === 'Infrastructure' ? 'fa-tools' : 'fa-triangle-exclamation'} text-xs`}></i>
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {report.title}
              </div>
            </button>
          );
        })}
        
        {reports.length === 0 && (
          <div className="flex items-center justify-center h-full text-gray-400 italic font-medium">
            No markers to display in this area.
          </div>
        )}
      </div>

      {!interactive && (
        <div className="absolute inset-0 bg-transparent flex items-center justify-center">
          <div className="bg-white/80 px-4 py-2 rounded-full text-xs font-bold text-gray-600 shadow-sm border border-gray-100">
            Preview Mode
          </div>
        </div>
      )}
    </div>
  );
};

export default ProblemMap;
