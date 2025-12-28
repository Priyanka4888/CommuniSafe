
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { ProblemCategory } from '../types';
import { CATEGORIES } from '../constants';

const ReportsPage: React.FC = () => {
  const { reports, addReport, deleteReport, resolveReport, currentUser } = useData();
  const [isAdding, setIsAdding] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Safety' as ProblemCategory,
    address: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addReport({
      ...formData,
      location: { 
        lat: 34.0522 + (Math.random() - 0.5) * 0.05, 
        lng: -118.2437 + (Math.random() - 0.5) * 0.05, 
        address: formData.address 
      },
      reporter: currentUser?.name || 'Anonymous'
    });
    setFormData({ title: '', description: '', category: 'Safety', address: '' });
    setIsAdding(false);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900">Problem Reports</h2>
          <p className="text-gray-600 font-medium">View and submit neighborhood issues.</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg 
            ${isAdding ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200'}`}
        >
          <i className={`fa-solid ${isAdding ? 'fa-xmark' : 'fa-plus'}`}></i>
          <span>{isAdding ? 'Cancel Reporting' : 'Report New Problem'}</span>
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border-2 border-blue-50 space-y-6 animate-slideUp">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-black text-gray-900 uppercase tracking-wide">What's the issue?</label>
              <input 
                required
                type="text" 
                placeholder="Brief title (e.g. Water leak, Pothole)" 
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-900 font-bold placeholder:text-gray-500 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black text-gray-900 uppercase tracking-wide">Category</label>
              <select 
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-900 font-bold focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value as ProblemCategory})}
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-black text-gray-900 uppercase tracking-wide">Exact Location / Address</label>
            <div className="relative">
              <i className="fa-solid fa-location-dot absolute left-4 top-4 text-gray-700"></i>
              <input 
                required
                type="text" 
                placeholder="Tag location or type the specific address" 
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-900 font-bold placeholder:text-gray-500 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-gray-900 uppercase tracking-wide">Detailed Description</label>
            <textarea 
              required
              rows={4}
              placeholder="Provide more specific details about the problem here..." 
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-900 font-bold placeholder:text-gray-500 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all resize-none"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-blue-200"
          >
            SUBMIT PROBLEM REPORT
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.length === 0 && (
          <div className="col-span-full py-20 text-center text-gray-500 font-medium bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <i className="fa-solid fa-folder-open text-4xl mb-4 opacity-20"></i>
            <p>No issues reported yet. Your neighborhood is looking great!</p>
          </div>
        )}
        {reports.map((report) => (
          <div key={report.id} className="bg-white rounded-3xl p-6 shadow-sm border-2 border-transparent hover:border-blue-100 hover:shadow-md transition-all group relative">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                ${report.status === 'Resolved' ? 'bg-green-100 text-green-700' : 
                  report.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}
              >
                {report.status}
              </span>
              <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {report.status !== 'Resolved' && (
                  <button onClick={() => resolveReport(report.id)} title="Mark as resolved" className="text-green-500 hover:bg-green-50 p-2 rounded-lg transition-colors">
                    <i className="fa-solid fa-check-circle"></i>
                  </button>
                )}
                <button onClick={() => deleteReport(report.id)} title="Remove report" className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                  <i className="fa-solid fa-trash-can"></i>
                </button>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{report.title}</h3>
            <p className="text-sm text-gray-700 mt-2 line-clamp-2 font-bold">{report.description}</p>
            
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-black text-gray-600">
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-location-dot text-blue-600"></i>
                <span className="truncate max-w-[150px]">{report.location.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-tag text-blue-600"></i>
                <span>{report.category}</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-user text-blue-600"></i>
                <span>{report.reporter}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-[10px] font-black uppercase text-gray-400 tracking-tighter">
              <span>REF: {report.id}</span>
              <span>{new Date(report.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsPage;
