import React, { useState } from 'react';
import { Search, BookOpen, Leaf, Bug, Droplets, Sun, Camera } from 'lucide-react';

interface KnowledgeEngineProps {
  language: 'en' | 'ml';
}

const KnowledgeEngine: React.FC<KnowledgeEngineProps> = ({ language }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const texts = {
    en: {
      title: 'Knowledge Engine',
      subtitle: 'Search for crop information and best practices',
      searchPlaceholder: 'Ask about crops, diseases, or farming techniques...',
      search: 'Search',
      categories: {
        all: 'All Topics',
        crops: 'Crop Management',
        diseases: 'Diseases & Pests',
        irrigation: 'Irrigation',
        weather: 'Weather & Climate',
        tools: 'Tools & Equipment'
      },
      popularSearches: 'Popular Searches',
      recentResults: 'Search Results'
    },
    ml: {
      title: 'വിജ്ഞാന എഞ്ചിൻ',
      subtitle: 'വിള വിവരങ്ങളും മികച്ച രീതികളും തിരയുക',
      searchPlaceholder: 'വിളകൾ, രോഗങ്ങൾ, അല്ലെങ്കിൽ കൃഷി വിദ്യകൾ കുറിച്ച് ചോദിക്കുക...',
      search: 'തിരയുക',
      categories: {
        all: 'എല്ലാ വിഷയങ്ങളും',
        crops: 'വിള പരിപാലനം',
        diseases: 'രോഗങ്ങളും കീടങ്ങളും',
        irrigation: 'നീർവിതരണം',
        weather: 'കാലാവസ്ഥയും കാലാപരിസ്ഥിതിയും',
        tools: 'ഉപകരണങ്ങളും സാമഗ്രികളും'
      },
      popularSearches: 'ജനപ്രിയ തിരയലുകൾ',
      recentResults: 'തിരയൽ ഫലങ്ങൾ'
    }
  };

  const popularSearches = {
    en: [
      'How to grow tomatoes',
      'Coconut tree diseases',
      'Rice cultivation tips',
      'Pest control methods',
      'Organic fertilizers',
      'Drip irrigation setup'
    ],
    ml: [
      'തക്കാളി എങ്ങനെ കൃഷി ചെയ്യാം',
      'തെങ്ങിന്റെ രോഗങ്ങൾ',
      'നെല്ല് കൃഷി ടിപ്സ്',
      'കീടനിയന്ത്രണ രീതികൾ',
      'ജൈവ വളങ്ങൾ',
      'ഡ്രിപ് ഇറിഗേഷൻ സെറ്റപ്പ്'
    ]
  };

  const knowledgeArticles = [
    {
      id: 1,
      category: 'crops',
      title: {
        en: 'Complete Guide to Tomato Cultivation',
        ml: 'തക്കാളി കൃഷിയുടെ സമ്പൂർണ്ണ ഗൈഡ്'
      },
      summary: {
        en: 'Learn everything about growing healthy tomatoes from seed to harvest.',
        ml: 'വിത്തിൽ നിന്ന് വിളവെടുക്കൽ വരെ ആരോഗ്യകരമായ തക്കാളി വളർത്തുന്നതിനെക്കുറിച്ച് എല്ലാം പഠിക്കുക.'
      },
      image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      category: 'diseases',
      title: {
        en: 'Identifying and Treating Coconut Palm Diseases',
        ml: 'തെങ്ങിന്റെ രോഗങ്ങൾ തിരിച്ചറിയുകയും ചികിത്സിക്കുകയും ചെയ്യുക'
      },
      summary: {
        en: 'Common diseases affecting coconut palms and their organic treatment methods.',
        ml: 'തെങ്ങുകളെ ബാധിക്കുന്ന സാധാരണ രോഗങ്ങളും അവയുടെ ജൈവിക ചികിത്സാ രീതികളും.'
      },
      image: 'https://images.pexels.com/photos/161056/coconut-palm-tree-nature-tropical-161056.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      category: 'irrigation',
      title: {
        en: 'Drip Irrigation Systems for Small Farms',
        ml: 'ചെറിയ കൃഷിക്ക് ഡ്രിപ് ഇറിഗേഷൻ സിസ്റ്റങ്ങൾ'
      },
      summary: {
        en: 'How to set up efficient drip irrigation for your vegetable garden.',
        ml: 'നിങ്ങളുടെ പച്ചക്കറി തോട്ടത്തിന് കാര്യക്ഷമമായ ഡ്രിപ് ഇറിഗേഷൻ എങ്ങനെ സ്ഥാപിക്കാം.'
      },
      image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      category: 'crops',
      title: {
        en: 'Organic Rice Farming Techniques',
        ml: 'ജൈവ നെല്ല് കൃഷി രീതികൾ'
      },
      summary: {
        en: 'Traditional and modern organic methods for sustainable rice cultivation.',
        ml: 'സുസ്ഥിര നെല്ല് കൃഷിക്കുള്ള പരമ്പരാഗതവും ആധുനികവുമായ ജൈവ രീതികൾ.'
      },
      image: 'https://images.pexels.com/photos/1059828/pexels-photo-1059828.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const categoryIcons = {
    all: BookOpen,
    crops: Leaf,
    diseases: Bug,
    irrigation: Droplets,
    weather: Sun,
    tools: Camera
  };

  const filteredArticles = selectedCategory === 'all' 
    ? knowledgeArticles 
    : knowledgeArticles.filter(article => article.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
          <BookOpen className="w-8 h-8 mr-3" />
          {texts[language].title}
        </h1>
        <p className="text-gray-600">{texts[language].subtitle}</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={texts[language].searchPlaceholder}
            className="w-full px-6 py-4 pr-12 border border-gray-300 rounded-xl text-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
          <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200">
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Popular Searches */}
        <div className="mt-4">
          <p className="text-sm text-gray-600 mb-3 font-medium">{texts[language].popularSearches}:</p>
          <div className="flex flex-wrap gap-2">
            {popularSearches[language].map((search, index) => (
              <button
                key={index}
                onClick={() => setSearchQuery(search)}
                className="text-sm bg-green-50 text-green-700 px-3 py-1 rounded-full hover:bg-green-100 transition-colors"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.entries(texts[language].categories).map(([key, value]) => {
            const IconComponent = categoryIcons[key as keyof typeof categoryIcons];
            const isActive = selectedCategory === key;
            
            return (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`p-4 rounded-xl text-center transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                }`}
              >
                <IconComponent className={`w-6 h-6 mx-auto mb-2 ${isActive ? 'text-white' : 'text-gray-600'}`} />
                <span className="text-sm font-medium">{value}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Knowledge Articles */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-6">{texts[language].recentResults}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article) => (
            <div key={article.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title[language]}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    {texts[language].categories[article.category]}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3 line-clamp-2">
                  {article.title[language]}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {article.summary[language]}
                </p>
                <button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-medium py-3 px-4 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200">
                  {language === 'en' ? 'Read More' : 'കൂടുതൽ വായിക്കുക'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeEngine;