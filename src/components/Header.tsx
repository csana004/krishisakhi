import React from 'react';
import { Home, Globe, Menu } from 'lucide-react';

interface HeaderProps {
  setCurrentPage: (page: string) => void;
  currentPage: string;
  language: 'en' | 'ml';
  setLanguage: (lang: 'en' | 'ml') => void;
}

const Header: React.FC<HeaderProps> = ({ setCurrentPage, currentPage, language, setLanguage }) => {
  const texts = {
    en: {
      title: 'Krishi Sakhi',
      subtitle: 'Your Digital Farming Companion'
    },
    ml: {
      title: 'കൃഷി സഖി',
      subtitle: 'നിങ്ങളുടെ ഡിജിറ്റൽ കൃഷി കൂട്ടുകാരി'
    }
  };

  return (
    <header className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setCurrentPage('home')}
          >
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
              <span className="text-green-600 text-xl font-bold">🌱</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">{texts[language].title}</h1>
              <p className="text-sm text-green-100">{texts[language].subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setLanguage(language === 'en' ? 'ml' : 'en')}
              className="flex items-center px-3 py-2 bg-green-500 rounded-lg hover:bg-green-400 transition-colors"
            >
              <Globe className="w-4 h-4 mr-1" />
              <span className="text-sm font-medium">{language === 'en' ? 'മലയാളം' : 'English'}</span>
            </button>
            
            <button
              onClick={() => setCurrentPage('home')}
              className={`p-2 rounded-lg transition-colors ${
                currentPage === 'home' ? 'bg-green-500' : 'hover:bg-green-500'
              }`}
            >
              <Home className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;