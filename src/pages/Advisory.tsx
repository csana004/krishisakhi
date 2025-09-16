import React from 'react';
import { AlertTriangle, Cloud, Bug, TrendingUp, Shield, Calendar } from 'lucide-react';

interface AdvisoryProps {
  language: 'en' | 'ml';
}

const Advisory: React.FC<AdvisoryProps> = ({ language }) => {
  const texts = {
    en: {
      title: 'Personalized Advisory',
      subtitle: 'Tailored recommendations for your farm',
      categories: {
        weather: 'Weather Advisory',
        pest: 'Pest & Disease Alert',
        market: 'Market Intelligence',
        crop: 'Crop Management',
        insurance: 'Insurance & Risk'
      }
    },
    ml: {
      title: 'വ്യക്തിഗത ഉപദേശം',
      subtitle: 'നിങ്ങളുടെ കൃഷിക്കുള്ള പ്രത്യേക ശുപാർശകൾ',
      categories: {
        weather: 'കാലാവസ്ഥാ ഉപദേശം',
        pest: 'കീട-രോഗ മുന്നറിയിപ്പ്',
        market: 'മാർക്കറ്റ് വിവരങ്ങൾ',
        crop: 'വിള പരിപാലനം',
        insurance: 'ഇൻഷുറൻസ് & റിസ്ക്'
      }
    }
  };

  const advisories = [
    {
      id: 1,
      category: 'weather',
      icon: Cloud,
      priority: 'high',
      title: {
        en: 'Heavy Rain Alert',
        ml: 'കനത്ത മഴ മുന്നറിയിപ്പ്'
      },
      description: {
        en: 'Heavy rainfall expected in the next 48 hours. Avoid field operations and ensure proper drainage.',
        ml: 'അടുത്ത 48 മണിക്കൂറിൽ കനത്ത മഴ പ്രതീക്ഷിക്കുന്നു. വയലിലെ പ്രവർത്തനങ്ങൾ ഒഴിവാക്കി നല്ല ഡ്രെയിനേജ് ഉറപ്പാക്കുക.'
      },
      action: {
        en: 'Take Action',
        ml: 'നടപടി എടുക്കുക'
      }
    },
    {
      id: 2,
      category: 'pest',
      icon: Bug,
      priority: 'urgent',
      title: {
        en: 'Brinjal Pest Outbreak',
        ml: 'വഴുതന കീടപ്രകോപം'
      },
      description: {
        en: 'Fruit and shoot borer detected in nearby farms. Inspect your brinjal crops immediately.',
        ml: 'സമീപത്തുള്ള കൃഷിയിൽ കായ്‌ തുരപ്പൻ കണ്ടെത്തി. നിങ്ങളുടെ വഴുതന വിള ഉടനെ പരിശോധിക്കുക.'
      },
      action: {
        en: 'Learn More',
        ml: 'കൂടുതൽ അറിയുക'
      }
    },
    {
      id: 3,
      category: 'market',
      icon: TrendingUp,
      priority: 'medium',
      title: {
        en: 'Tomato Price Surge',
        ml: 'തക്കാളി വില വർധന'
      },
      description: {
        en: 'Tomato prices increased by 25% this week. Good time to harvest and sell if ready.',
        ml: 'ഈ ആഴ്ച തക്കാളി വില 25% വർദ്ധിച്ചു. തയ്യാറാണെങ്കിൽ വിളവെടുത്ത് വിൽക്കാൻ നല്ല സമയം.'
      },
      action: {
        en: 'View Prices',
        ml: 'വില കാണുക'
      }
    },
    {
      id: 4,
      category: 'crop',
      icon: Calendar,
      priority: 'medium',
      title: {
        en: 'Coconut Fertilization Due',
        ml: 'തെങ്ങിന് വളം കൊടുക്കേണ്ട സമയം'
      },
      description: {
        en: 'Time for the second round of fertilizer application for your coconut trees.',
        ml: 'നിങ്ങളുടെ തെങ്ങുകൾക്ക് രണ്ടാം തവണ വളം കൊടുക്കേണ്ട സമയമായി.'
      },
      action: {
        en: 'Set Reminder',
        ml: 'റിമൈൻഡർ സെറ്റ് ചെയ്യുക'
      }
    },
    {
      id: 5,
      category: 'insurance',
      icon: Shield,
      priority: 'low',
      title: {
        en: 'Crop Insurance Renewal',
        ml: 'വിള ഇൻഷുറൻസ് പുതുക്കൽ'
      },
      description: {
        en: 'Your crop insurance expires in 30 days. Renew now to avoid coverage gaps.',
        ml: 'നിങ്ങളുടെ വിള ഇൻഷുറൻസ് 30 ദിവസത്തിൽ കാലഹരണ പ്പെടുന്നു. കവറേജ് വിടവ് ഒഴിവാക്കാൻ ഇപ്പോൾ പുതുക്കുക.'
      },
      action: {
        en: 'Renew Now',
        ml: 'ഇപ്പോൾ പുതുക്കുക'
      }
    }
  ];

  const priorityColors = {
    urgent: 'from-red-500 to-red-600 border-red-200',
    high: 'from-orange-500 to-orange-600 border-orange-200',
    medium: 'from-yellow-500 to-yellow-600 border-yellow-200',
    low: 'from-blue-500 to-blue-600 border-blue-200'
  };

  const priorityBadgeColors = {
    urgent: 'bg-red-100 text-red-800',
    high: 'bg-orange-100 text-orange-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-blue-100 text-blue-800'
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{texts[language].title}</h1>
        <p className="text-gray-600">{texts[language].subtitle}</p>
      </div>

      <div className="space-y-6">
        {advisories.map((advisory) => {
          const IconComponent = advisory.icon;
          const priorityColorClass = priorityColors[advisory.priority];
          const badgeColorClass = priorityBadgeColors[advisory.priority];

          return (
            <div
              key={advisory.id}
              className={`bg-gradient-to-r ${priorityColorClass} rounded-2xl p-1 shadow-lg`}
            >
              <div className="bg-white rounded-xl p-6 h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gray-100 rounded-full">
                      <IconComponent className="w-6 h-6 text-gray-700" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${badgeColorClass}`}>
                          {texts[language].categories[advisory.category]}
                        </span>
                        {advisory.priority === 'urgent' && (
                          <AlertTriangle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        {advisory.title[language]}
                      </h3>
                      <p className="text-gray-600">
                        {advisory.description[language]}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <button className={`bg-gradient-to-r ${priorityColorClass} text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity`}>
                    {advisory.action[language]}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 text-center shadow-lg">
          <div className="text-2xl font-bold text-red-600">1</div>
          <div className="text-sm text-gray-600">
            {language === 'en' ? 'Urgent' : 'അടിയന്തിരം'}
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-lg">
          <div className="text-2xl font-bold text-orange-600">1</div>
          <div className="text-sm text-gray-600">
            {language === 'en' ? 'High' : 'ഉയർന്ന്'}
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-lg">
          <div className="text-2xl font-bold text-yellow-600">2</div>
          <div className="text-sm text-gray-600">
            {language === 'en' ? 'Medium' : 'ഇടത്തരം'}
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-lg">
          <div className="text-2xl font-bold text-blue-600">1</div>
          <div className="text-sm text-gray-600">
            {language === 'en' ? 'Low' : 'കുറഞ്ഞ്'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Advisory;