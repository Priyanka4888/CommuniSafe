
import React, { useState } from 'react';
import { DataProvider, useData } from './context/DataContext';
import Layout from './components/Layout';
import { AuthPage } from './pages/AuthPages';
import Dashboard from './pages/Dashboard';
import ReportsPage from './pages/ReportsPage';
import CommunityMapPage from './pages/CommunityMapPage';
import ForumPage from './pages/ForumPage';
import AlertsPage from './pages/AlertsPage';
import EmergencyContacts from './pages/EmergencyContacts';

const MainContent: React.FC = () => {
  const { currentUser } = useData();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [authType, setAuthType] = useState<'login' | 'signup'>('signup');

  if (!currentUser) {
    return <AuthPage type={authType} onSwitch={setAuthType} />;
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard onNavigate={setActiveTab} />;
      case 'reports': return <ReportsPage />;
      case 'map': return <CommunityMapPage />;
      case 'forum': return <ForumPage />;
      case 'alerts': return <AlertsPage />;
      case 'emergency': return <EmergencyContacts />;
      default: return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderTab()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <DataProvider>
      <MainContent />
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .animate-slideUp { animation: slideUp 0.4s ease-out; }
      `}</style>
    </DataProvider>
  );
};

export default App;
