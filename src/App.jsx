import { useState } from 'react';
import { Navigation } from './components/Navigation.jsx';
import { HomePage } from './components/HomePage.jsx';
import { CitizenPortal } from './components/CitizenPortal.jsx';
import { UtilityDashboard } from './components/UtilityDashboard.jsx';
import { LogisticsPortal } from './components/LogisticsPortal.jsx';
import { TransportPortal } from './components/TransportPortal.jsx';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'citizen':
        return <CitizenPortal />;
      case 'utility':
        return <UtilityDashboard />;
      case 'logistics':
        return <LogisticsPortal />;
      case 'transport':
        return <TransportPortal />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderPage()}
    </div>
  );
}