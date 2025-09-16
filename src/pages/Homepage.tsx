import React from 'react';
import { User, MessageCircle, Activity, Bell, BookOpen, CreditCard, MapPin, Users, Cloud, Bug } from 'lucide-react';

interface HomepageProps {
  setCurrentPage: (page: string) => void;
  language: 'en' | 'ml';
}

const Homepage: React.FC<HomepageProps> = ({ setCurrentPage, language }) => {
  const texts = {
    en: {
      advisories: 'Today\'s Advisories',
      navigation: 'Quick Navigation',
      weatherAlert: '🌧️ Rain expected tomorrow, avoid spraying',
      pestAlert: '🐛 Pest outbreak reported nearby. Inspect your brinjal crop',
      marketUpdate: '📈 Tomato prices up by 15% this week'
    },
    ml: {
      advisories: 'ഇന്നത്തെ ഉപദേശങ്ങൾ',
      navigation: 'പെട്ടെന്നുള്ള നാവിഗേഷൻ',
      weatherAlert: '🌧️ നാളെ മഴ പ്രതീക്ഷിക്കുന്നു, സ്പ്രേ ഒഴിവാക്കുക',
      pestAlert: '🐛 സമീപത്ത് കീടപ്രകോപം റിപ്പോർട്ട് ചെയ്യപ്പെട്ടു. നിങ്ങളുടെ വഴുതന വിള പരിശോധിക്കുക',
      marketUpdate: '📈 ഈ ആഴ്ച തക്കാളി വില 15% വർദ്ധിച്ചു'
    }
  };

  const navigationItems = [
    {
      key: 'profile',
      icon: User,
      en: 'Farmer & Farm Profile',
      ml: 'കർഷകൻ & ഫാം പ്രൊഫൈൽ',
      bgColor: 'from-blue-400 to-blue-500',
      textColor: 'text-white'
    },
    {
      key: 'chat',
      icon: MessageCircle,
      en: 'Chat (Text/Voice)',
      ml: 'ചാറ്റ് (ടെക്സ്റ്റ്/വോയ്സ്)',
      bgColor: 'from-green-400 to-green-500',
      textColor: 'text-white'
    },
    {
      key: 'activity',
      icon: Activity,
      en: 'Activity Tracker',
      ml: 'ആക്ടിവിറ്റി ട്രാക്കർ',
      bgColor: 'from-purple-400 to-purple-500',
      textColor: 'text-white'
    },
    {
      key: 'advisory',
      icon: Bell,
      en: 'Personalized Advisory',
      ml: 'വ്യക്തിഗത ഉപദേശം',
      bgColor: 'from-orange-400 to-orange-500',
      textColor: 'text-white'
    },
    {
      key: 'reminders',
      icon: Bell,
      en: 'Reminders & Alerts',
      ml: 'ഓർമ്മപ്പെടുത്തലുകൾ',
      bgColor: 'from-red-400 to-red-500',
      textColor: 'text-white'
    },
    {
      key: 'knowledge',
      icon: BookOpen,
      en: 'Knowledge Engine',
      ml: 'വിജ്ഞാന എഞ്ചിൻ',
      bgColor: 'from-indigo-400 to-indigo-500',
      textColor: 'text-white'
    },
    {
      key: 'ledger',
      icon: CreditCard,
      en: 'Krishi-Ledger',
      ml: 'കൃഷി-ലെഡ്ജർ',
      bgColor: 'from-yellow-400 to-yellow-500',
      textColor: 'text-gray-800'
    },
    {
      key: 'shops',
      icon: MapPin,
      en: 'Fertilizer Shops Nearby',
      ml: 'സമീപത്തുള്ള രാസവള കടകൾ',
      bgColor: 'from-teal-400 to-teal-500',
      textColor: 'text-white'
    },
    {
      key: 'community',
      icon: Users,
      en: 'Farmer Community',
      ml: 'കർഷക സമൂഹം',
      bgColor: 'from-pink-400 to-pink-500',
      textColor: 'text-white'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-8">
      {/* Advisory Banner */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <Bell className="w-6 h-6 mr-2" />
          {texts[language].advisories}
        </h2>
        <div className="space-y-3">
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <p className="font-medium">{texts[language].weatherAlert}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <p className="font-medium">{texts[language].pestAlert}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <p className="font-medium">{texts[language].marketUpdate}</p>
          </div>
        </div>
      </div>

      {/* Quick Navigation */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {texts[language].navigation}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => setCurrentPage(item.key)}
                className={`bg-gradient-to-br ${item.bgColor} p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-left`}
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <IconComponent className={`w-6 h-6 ${item.textColor}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-bold text-lg mb-1 ${item.textColor}`}>
                      {item[language]}
                    </h3>
                    <p className={`text-sm opacity-80 ${item.textColor}`}>
                      {language === 'en' ? 'Tap to access' : 'ആക്സസ് ചെയ്യാൻ ടാപ്പ് ചെയ്യുക'}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Homepage;