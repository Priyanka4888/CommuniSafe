
import React, { useState } from 'react';
import { useData } from '../context/DataContext';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const { currentUser, logout, alerts } = useData();
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-house' },
    { id: 'reports', label: 'Reports', icon: 'fa-triangle-exclamation' },
    { id: 'map', label: 'Community Map', icon: 'fa-map-location-dot' },
    { id: 'forum', label: 'Community Forum', icon: 'fa-comments' },
    { id: 'alerts', label: 'Live Alerts', icon: 'fa-bell' },
    { id: 'emergency', label: 'Emergency', icon: 'fa-phone-flip' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">CommuniSafe</h1>
        <button onClick={() => setSidebarOpen(!isSidebarOpen)}>
          <i className={`fa-solid ${isSidebarOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transition-transform duration-300 transform md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 hidden md:block">
            <h1 className="text-2xl font-black text-blue-600 tracking-tight">CommuniSafe</h1>
            <p className="text-xs text-gray-500 font-medium">Community Safety Hub</p>
          </div>

          <nav className="flex-1 px-4 space-y-2 mt-4 md:mt-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors font-medium
                  ${activeTab === item.id ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'}`}
              >
                <i className={`fa-solid ${item.icon} w-6 text-lg`}></i>
                <span>{item.label}</span>
                {item.id === 'alerts' && alerts.length > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                    {alerts.length}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <i className="fa-solid fa-user"></i>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">{currentUser?.name}</p>
                <p className="text-xs text-gray-500 truncate">{currentUser?.email}</p>
              </div>
            </div>
            <button 
              onClick={logout}
              className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 font-medium transition-colors"
            >
              <i className="fa-solid fa-right-from-bracket"></i>
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
