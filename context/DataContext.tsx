
import React, { createContext, useContext, useState, useEffect } from 'react';
import { ProblemReport, CommunityPost, SafetyAlert, User } from '../types';

interface DataContextType {
  reports: ProblemReport[];
  posts: CommunityPost[];
  alerts: SafetyAlert[];
  currentUser: User | null;
  addReport: (report: Omit<ProblemReport, 'id' | 'status' | 'createdAt'>) => void;
  deleteReport: (id: string) => void;
  resolveReport: (id: string) => void;
  addPost: (post: Omit<CommunityPost, 'id' | 'createdAt'>) => void;
  login: (email: string) => void;
  logout: () => void;
  signup: (name: string, email: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reports, setReports] = useState<ProblemReport[]>(() => {
    const saved = localStorage.getItem('cs_reports');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        title: 'Broken Street Light',
        description: 'Street light at the corner of Oak St is flickering.',
        category: 'Infrastructure',
        location: { lat: 34.0522, lng: -118.2437, address: '123 Oak St' },
        reporter: 'System Admin',
        status: 'Pending',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Pothole on Main Road',
        description: 'Large pothole near the school entrance.',
        category: 'Safety',
        location: { lat: 34.0525, lng: -118.2440, address: 'Main Rd & School Ln' },
        reporter: 'Jane Doe',
        status: 'In Progress',
        createdAt: new Date().toISOString()
      }
    ];
  });

  const [posts, setPosts] = useState<CommunityPost[]>(() => {
    const saved = localStorage.getItem('cs_posts');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        author: 'John Smith',
        title: 'Neighborhood Cleanup Day',
        content: 'Join us this Saturday for a community park cleanup!',
        type: 'Event',
        createdAt: new Date().toISOString()
      }
    ];
  });

  const [alerts, setAlerts] = useState<SafetyAlert[]>([
    { id: '1', severity: 'High', message: 'Heavy storm warning for tonight. Secure loose items.', timestamp: new Date().toISOString() },
    { id: '2', severity: 'Medium', message: 'Routine water maintenance scheduled for Main St.', timestamp: new Date().toISOString() }
  ]);

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('cs_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Simple persistence for registered users to simulate a DB
  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('cs_registered_users');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cs_reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('cs_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('cs_registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const addReport = (data: Omit<ProblemReport, 'id' | 'status' | 'createdAt'>) => {
    const newReport: ProblemReport = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    setReports(prev => [newReport, ...prev]);
  };

  const deleteReport = (id: string) => {
    setReports(prev => prev.filter(r => r.id !== id));
  };

  const resolveReport = (id: string) => {
    setReports(prev => prev.map(r => r.id === id ? { ...r, status: 'Resolved' } : r));
  };

  const addPost = (data: Omit<CommunityPost, 'id' | 'createdAt'>) => {
    const newPost: CommunityPost = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const login = (email: string) => {
    // Check if user exists in our registered list
    const existing = registeredUsers.find(u => u.email === email);
    const user: User = existing || { id: 'u1', name: email.split('@')[0], email, role: 'user' };
    setCurrentUser(user);
    localStorage.setItem('cs_user', JSON.stringify(user));
  };

  const signup = (name: string, email: string) => {
    const newUser: User = { id: Math.random().toString(36).substr(2, 9), name, email, role: 'user' };
    setRegisteredUsers(prev => [...prev, newUser]);
    // Note: We DO NOT call setCurrentUser here to ensure the flow goes back to login
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('cs_user');
  };

  return (
    <DataContext.Provider value={{
      reports, posts, alerts, currentUser,
      addReport, deleteReport, resolveReport, addPost,
      login, logout, signup
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};
