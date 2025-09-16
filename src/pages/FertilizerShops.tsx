import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Star, Search } from 'lucide-react';

interface FertilizerShopsProps {
  language: 'en' | 'ml';
}

const FertilizerShops: React.FC<FertilizerShopsProps> = ({ language }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const texts = {
    en: {
      title: 'Authorized Fertilizer Shops',
      subtitle: 'Find nearby certified fertilizer dealers',
      search: 'Search shops...',
      filters: {
        all: 'All Shops',
        organic: 'Organic Fertilizers',
        chemical: 'Chemical Fertilizers',
        seeds: 'Seeds & Pesticides',
        equipment: 'Farm Equipment'
      },
      getDirections: 'Get Directions',
      callShop: 'Call Shop',
      openNow: 'Open Now',
      closed: 'Closed',
      rating: 'Rating',
      distance: 'Distance',
      services: 'Services Available'
    },
    ml: {
      title: 'അംഗീകൃത രാസവള കടകൾ',
      subtitle: 'സമീപത്തുള്ള സർട്ടിഫൈഡ് രാസവള വിതരണക്കാരെ കണ്ടെത്തുക',
      search: 'കടകൾ തിരയുക...',
      filters: {
        all: 'എല്ലാ കടകളും',
        organic: 'ജൈവ വളങ്ങൾ',
        chemical: 'രാസവളങ്ങൾ',
        seeds: 'വിത്തുകളും കീടനാശിനികളും',
        equipment: 'കൃഷി ഉപകരണങ്ങൾ'
      },
      getDirections: 'വഴികാട്ടി നേടുക',
      callShop: 'കടയിൽ വിളിക്കുക',
      openNow: 'ഇപ്പോൾ തുറന്നിരിക്കുന്നു',
      closed: 'അടച്ചിരിക്കുന്നു',
      rating: 'റേറ്റിംഗ്',
      distance: 'ദൂരം',
      services: 'ലഭ്യമായ സേവനങ്ങൾ'
    }
  };

  const shops = [
    {
      id: 1,
      name: 'Krishna Agro Center',
      owner: language === 'en' ? 'Ravi Kumar' : 'രവി കുമാർ',
      address: language === 'en' ? 'Main Road, Kochi - 682001' : 'മെയിൻ റോഡ്, കൊച്ചി - 682001',
      phone: '+91-9876543210',
      distance: '2.5 km',
      rating: 4.5,
      isOpen: true,
      openTime: '8:00 AM - 8:00 PM',
      specialities: language === 'en' 
        ? ['Organic Fertilizers', 'Seeds', 'Pesticides']
        : ['ജൈവ വളങ്ങൾ', 'വിത്തുകൾ', 'കീടനാശിനികൾ'],
      type: 'organic',
      image: 'https://images.pexels.com/photos/2168295/pexels-photo-2168295.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      name: 'Modern Farm Store',
      owner: language === 'en' ? 'Suresh Nair' : 'സുരേഷ് നായർ',
      address: language === 'en' ? 'Market Junction, Ernakulam - 682016' : 'മാർക്കറ്റ് ജംഗ്ഷൻ, എറണാകുളം - 682016',
      phone: '+91-9876543211',
      distance: '3.2 km',
      rating: 4.2,
      isOpen: false,
      openTime: '9:00 AM - 7:00 PM',
      specialities: language === 'en' 
        ? ['Chemical Fertilizers', 'Farm Tools', 'Irrigation']
        : ['രാസവളങ്ങൾ', 'കാർഷിക ഉപകരണങ്ങൾ', 'നീർവിതരണം'],
      type: 'chemical',
      image: 'https://images.pexels.com/photos/1112077/pexels-photo-1112077.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      name: 'Green Valley Supplies',
      owner: language === 'en' ? 'Maya Devi' : 'മായാ ദേവി',
      address: language === 'en' ? 'NH Bypass, Kochi - 682024' : 'എൻഎച്ച് ബൈപാസ്, കൊച്ചി - 682024',
      phone: '+91-9876543212',
      distance: '4.1 km',
      rating: 4.7,
      isOpen: true,
      openTime: '7:00 AM - 9:00 PM',
      specialities: language === 'en' 
        ? ['Seeds', 'Organic Fertilizers', 'Plant Protection']
        : ['വിത്തുകൾ', 'ജൈവ വളങ്ങൾ', 'സസ്യ സംരക്ഷണം'],
      type: 'seeds',
      image: 'https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      name: 'Farmers Choice',
      owner: language === 'en' ? 'Raj Mohan' : 'രാജ് മോഹൻ',
      address: language === 'en' ? 'Palarivattom, Kochi - 682025' : 'പാലാരിവട്ടം, കൊച്ചി - 682025',
      phone: '+91-9876543213',
      distance: '5.8 km',
      rating: 4.3,
      isOpen: true,
      openTime: '8:30 AM - 7:30 PM',
      specialities: language === 'en' 
        ? ['Farm Equipment', 'Fertilizers', 'Advisory']
        : ['കാർഷിക ഉപകരണങ്ങൾ', 'വളങ്ങൾ', 'ഉപദേശം'],
      type: 'equipment',
      image: 'https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const filteredShops = selectedFilter === 'all' 
    ? shops.filter(shop => shop.name.toLowerCase().includes(searchQuery.toLowerCase()) || shop.owner.toLowerCase().includes(searchQuery.toLowerCase()))
    : shops.filter(shop => shop.type === selectedFilter && (shop.name.toLowerCase().includes(searchQuery.toLowerCase()) || shop.owner.toLowerCase().includes(searchQuery.toLowerCase())));

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
          <MapPin className="w-8 h-8 mr-3" />
          {texts[language].title}
        </h1>
        <p className="text-gray-600">{texts[language].subtitle}</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={texts[language].search}
              className="w-full px-6 py-4 pr-12 border border-gray-300 rounded-xl text-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {Object.entries(texts[language].filters).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setSelectedFilter(key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedFilter === key
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      {/* Shops Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredShops.map((shop) => (
          <div key={shop.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="h-48 overflow-hidden">
              <img
                src={shop.image}
                alt={shop.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{shop.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{shop.owner}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1 fill-current" />
                      <span>{shop.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>{shop.distance}</span>
                    </div>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  shop.isOpen 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {shop.isOpen ? texts[language].openNow : texts[language].closed}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-gray-600 text-sm mb-2 flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {shop.address}
                </p>
                <p className="text-gray-600 text-sm flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {shop.openTime}
                </p>
              </div>

              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">{texts[language].services}:</p>
                <div className="flex flex-wrap gap-2">
                  {shop.specialities.map((speciality, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full"
                    >
                      {speciality}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${shop.phone}`}
                  className="flex items-center justify-center bg-blue-500 text-white px-4 py-3 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {texts[language].callShop}
                </a>
                <button className="flex items-center justify-center bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-3 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200">
                  <Navigation className="w-4 h-4 mr-2" />
                  {texts[language].getDirections}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredShops.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-lg font-medium mb-2">
            {language === 'en' ? 'No shops found' : 'കടകൾ കണ്ടെത്തിയില്ല'}
          </p>
          <p>
            {language === 'en' ? 'Try adjusting your search or filters' : 'നിങ്ങളുടെ തിരയൽ അല്ലെങ്കിൽ ഫിൽട്ടറുകൾ ക്രമീകരിക്കാൻ ശ്രമിക്കുക'}
          </p>
        </div>
      )}
    </div>
  );
};

export default FertilizerShops;