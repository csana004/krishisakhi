import React, { useState } from 'react';
import Header from './components/Header';
import Homepage from './pages/Homepage';
import FarmerProfile from './pages/FarmerProfile';
import ChatInterface from './pages/ChatInterface';
import ActivityTracker from './pages/ActivityTracker';
import Advisory from './pages/Advisory';
import Reminders from './pages/Reminders';
import KnowledgeEngine from './pages/KnowledgeEngine';
import KrishiLedger from './pages/KrishiLedger';
import FertilizerShops from './pages/FertilizerShops';
import Community from './pages/Community';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [language, setLanguage] = useState<'en' | 'ml'>('en');

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'profile':
        return <FarmerProfile language={language} />;
      case 'chat':
        return <ChatInterface language={language} />;
      case 'activity':
        return <ActivityTracker language={language} />;
      case 'advisory':
        return <Advisory language={language} />;
      case 'reminders':
        return <Reminders language={language} />;
      case 'knowledge':
        return <KnowledgeEngine language={language} />;
      case 'ledger':
        return <KrishiLedger language={language} />;
      case 'shops':
        return <FertilizerShops language={language} />;
      case 'community':
        return <Community language={language} />;
      default:
        return <Homepage setCurrentPage={setCurrentPage} language={language} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
      <Header 
        setCurrentPage={setCurrentPage} 
        currentPage={currentPage}
        language={language}
        setLanguage={setLanguage}
      />
      <main>
        {renderCurrentPage()}
      </main>
    </div>
  );
}

export default App;