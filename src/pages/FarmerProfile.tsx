import React, { useState } from 'react';
import { User, MapPin, Droplets, Wheat, Save } from 'lucide-react';

interface FarmerProfileProps {
  language: 'en' | 'ml';
}

const FarmerProfile: React.FC<FarmerProfileProps> = ({ language }) => {
  const [profile, setProfile] = useState({
    name: '',
    location: '',
    landSize: '',
    crops: '',
    soilType: '',
    irrigation: ''
  });

  const texts = {
    en: {
      title: 'Farmer & Farm Profile',
      subtitle: 'Tell us about yourself and your farm',
      name: 'Full Name',
      location: 'Village/Location',
      landSize: 'Land Size (in acres)',
      crops: 'Main Crops',
      soilType: 'Soil Type',
      irrigation: 'Irrigation Method',
      save: 'Save Profile',
      namePlaceholder: 'Enter your full name',
      locationPlaceholder: 'Enter your village or location',
      landSizePlaceholder: 'e.g., 2.5 acres',
      cropsPlaceholder: 'e.g., Rice, Coconut, Banana',
      saved: 'Profile saved successfully!'
    },
    ml: {
      title: 'കർഷകൻ & ഫാം പ്രൊഫൈൽ',
      subtitle: 'നിങ്ങളെയും നിങ്ങളുടെ കൃഷിയെയും കുറിച്ച് പറയുക',
      name: 'മുഴുവൻ പേര്',
      location: 'ഗ്രാമം/സ്ഥലം',
      landSize: 'ഭൂമിയുടെ വിസ്തീർണ്ണം (ഏക്കറിൽ)',
      crops: 'പ്രധാന വിളകൾ',
      soilType: 'മണ്ണിന്റെ തരം',
      irrigation: 'നീർവിതരണ രീതി',
      save: 'പ്രൊഫൈൽ സേവ് ചെയ്യുക',
      namePlaceholder: 'നിങ്ങളുടെ മുഴുവൻ പേര് നൽകുക',
      locationPlaceholder: 'നിങ്ങളുടെ ഗ്രാമം അല്ലെങ്കിൽ സ്ഥലം നൽകുക',
      landSizePlaceholder: 'ഉദാ., 2.5 ഏക്കർ',
      cropsPlaceholder: 'ഉദാ., നെല്ല്, തെങ്ങ്, വാഴ',
      saved: 'പ്രൊഫൈൽ വിജയകരമായി സേവ് ചെയ്തു!'
    }
  };

  const soilTypes = {
    en: ['Clay', 'Sandy', 'Loamy', 'Red Soil', 'Black Soil'],
    ml: ['കളിമണ്ണ്', 'മണൽമണ്ണ്', 'പഴുത്ത മണ്ണ്', 'ചുവന്ന മണ്ണ്', 'കരിമണ്ണ്']
  };

  const irrigationMethods = {
    en: ['Rain-fed', 'Well Irrigation', 'Drip Irrigation', 'Sprinkler', 'Canal'],
    ml: ['മഴ അധിഷ്ഠിതം', 'കിണർ നീർവിതരണം', 'ഡ്രിപ് ഇറിഗേഷൻ', 'സ്പ്രിങ്ക്ലർ', 'കനാൽ']
  };

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {texts[language].title}
          </h1>
          <p className="text-gray-600">
            {texts[language].subtitle}
          </p>
        </div>

        {saved && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6">
            {texts[language].saved}
          </div>
        )}

        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 inline mr-2" />
              {texts[language].name}
            </label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder={texts[language].namePlaceholder}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-2" />
              {texts[language].location}
            </label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder={texts[language].locationPlaceholder}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {texts[language].landSize}
            </label>
            <input
              type="text"
              value={profile.landSize}
              onChange={(e) => setProfile({ ...profile, landSize: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder={texts[language].landSizePlaceholder}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Wheat className="w-4 h-4 inline mr-2" />
              {texts[language].crops}
            </label>
            <input
              type="text"
              value={profile.crops}
              onChange={(e) => setProfile({ ...profile, crops: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder={texts[language].cropsPlaceholder}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {texts[language].soilType}
            </label>
            <select
              value={profile.soilType}
              onChange={(e) => setProfile({ ...profile, soilType: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            >
              <option value="">Select soil type</option>
              {soilTypes[language].map((type, index) => (
                <option key={index} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Droplets className="w-4 h-4 inline mr-2" />
              {texts[language].irrigation}
            </label>
            <select
              value={profile.irrigation}
              onChange={(e) => setProfile({ ...profile, irrigation: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            >
              <option value="">Select irrigation method</option>
              {irrigationMethods[language].map((method, index) => (
                <option key={index} value={method}>
                  {method}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center justify-center"
          >
            <Save className="w-5 h-5 mr-2" />
            {texts[language].save}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FarmerProfile;