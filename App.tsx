
import React, { useState } from 'react';
import { Tab, Event, UserRole } from './types';
import Sidebar from './components/Sidebar';
import DashboardTab from './components/DashboardTab';
import ChatTab from './components/ChatTab';
import ImageTab from './components/ImageTab';
import VoiceTab from './components/VoiceTab';
import VideoTab from './components/VideoTab';
import AdminTab from './components/AdminTab';
import AdminLogin from './components/AdminLogin';
import { INITIAL_EVENTS } from './services/gemini';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>('student');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Chat);
  const [events, setEvents] = useState<Event[]>(INITIAL_EVENTS);

  const handleAdminLogin = (success: boolean) => {
    if (success) {
      setRole('admin');
      setIsLoggedIn(true);
      setActiveTab(Tab.Admin);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setRole('student');
    setActiveTab(Tab.Chat);
  };

  const addEvent = (newEvent: Event) => {
    setEvents(prev => [...prev, newEvent]);
  };

  const updateEvent = (updatedEvent: Event) => {
    setEvents(prev => prev.map(e => e.id === updatedEvent.id ? updatedEvent : e));
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  // If trying to access admin tab but not logged in, show login
  const renderContent = () => {
    if (activeTab === Tab.Login) {
      return <AdminLogin onLogin={handleAdminLogin} />;
    }

    if (role === 'admin' && !isLoggedIn && activeTab !== Tab.Chat) {
      return <AdminLogin onLogin={handleAdminLogin} />;
    }

    switch (activeTab) {
      case Tab.Chat: return <ChatTab events={events} role={role} />;
      case Tab.Admin: return <AdminTab events={events} onAdd={addEvent} onUpdate={updateEvent} onDelete={deleteEvent} />;
      case Tab.Dashboard: return <DashboardTab events={events} />;
      case Tab.Image: return <ImageTab />;
      case Tab.Voice: return <VoiceTab />;
      case Tab.Video: return <VideoTab />;
      default: return <ChatTab events={events} role={role} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden text-slate-100">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        role={role} 
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
      />
      
      <main className="flex-1 relative overflow-y-auto custom-scrollbar">
        <div className="max-w-6xl mx-auto p-4 md:p-8 h-full">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
