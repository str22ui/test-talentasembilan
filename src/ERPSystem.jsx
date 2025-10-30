import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Reports from './pages/Reports';
import Finance from './pages/Finance';
import Human from './pages/HumanResources';
import Customer from './pages/Customer';
import Projects from './pages/Projects';

const ERPSystem = () => {
  const [activeModule, setActiveModule] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  if (!isLoggedIn) return <LoginPage setIsLoggedIn={setIsLoggedIn} setActiveModule={setActiveModule} />;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* <Header /> */}
        <main className="flex-1 overflow-y-auto">
          {activeModule === 'dashboard' && <Dashboard />}
          {activeModule === 'inventory' && <Inventory />}
          {activeModule === 'finance' && <Finance />}
          {activeModule === 'reports' && <Reports />}
          {activeModule === 'human' && <Human />}
          {activeModule === 'customer' && <Customer />}
          {activeModule === 'projects' && <Projects />}
        </main>
      </div>
    </div>
  );
};

export default ERPSystem;
