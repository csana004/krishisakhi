import React, { useState } from 'react';
import { Plus, Calendar, Sprout, Droplets, Bug, FlaskConical, Clock } from 'lucide-react';

interface ActivityTrackerProps {
  language: 'en' | 'ml';
}

interface Activity {
  id: number;
  type: 'sowing' | 'irrigation' | 'pest' | 'fertilizer';
  description: string;
  date: Date;
  crop?: string;
}

const ActivityTracker: React.FC<ActivityTrackerProps> = ({ language }) => {
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: 1,
      type: 'sowing',
      description: language === 'en' ? 'Sowed tomato seeds in field A' : 'ഫീൽഡ് A-യിൽ തക്കാളി വിത്ത് പാകി',
      date: new Date('2024-01-15'),
      crop: 'Tomato'
    },
    {
      id: 2,
      type: 'irrigation',
      description: language === 'en' ? 'Watered the vegetable garden' : 'പച്ചക്കറി തോട്ടത്തിൽ വെള്ളം കൊടുത്തു',
      date: new Date('2024-01-16'),
    },
    {
      id: 3,
      type: 'pest',
      description: language === 'en' ? 'Applied neem spray for pest control' : 'കീടനിയന്ത്രണത്തിന് വേപ്പ് സ്പ്രേ ചെയ്തു',
      date: new Date('2024-01-17'),
      crop: 'Brinjal'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newActivity, setNewActivity] = useState({
    type: 'sowing' as const,
    description: '',
    crop: ''
  });

  const texts = {
    en: {
      title: 'Activity Tracker',
      subtitle: 'Log your daily farming activities',
      addActivity: 'Add New Activity',
      activityType: 'Activity Type',
      description: 'Description',
      crop: 'Crop (optional)',
      save: 'Save Activity',
      cancel: 'Cancel',
      recentActivities: 'Recent Activities',
      noActivities: 'No activities logged yet',
      types: {
        sowing: 'Sowing',
        irrigation: 'Irrigation',
        pest: 'Pest Control',
        fertilizer: 'Fertilizer'
      },
      placeholders: {
        description: 'Describe what you did...',
        crop: 'Which crop?'
      }
    },
    ml: {
      title: 'ആക്ടിവിറ്റി ട്രാക്കർ',
      subtitle: 'നിങ്ങളുടെ ദൈനംദിന കൃഷി പ്രവർത്തനങ്ങൾ രേഖപ്പെടുത്തുക',
      addActivity: 'പുതിയ പ്രവർത്തനം ചേർക്കുക',
      activityType: 'പ്രവർത്തന തരം',
      description: 'വിവരണം',
      crop: 'വിള (ഓപ്ഷണൽ)',
      save: 'പ്രവർത്തനം സേവ് ചെയ്യുക',
      cancel: 'റദ്ദാക്കുക',
      recentActivities: 'സമീപകാല പ്രവർത്തനങ്ങൾ',
      noActivities: 'ഇതുവരെ പ്രവർത്തനങ്ങൾ ലോഗ് ചെയ്തിട്ടില്ല',
      types: {
        sowing: 'വിത്ത് വിതയൽ',
        irrigation: 'നീർവിതരണം',
        pest: 'കീടനിയന്ത്രണം',
        fertilizer: 'വളപ്രയോഗം'
      },
      placeholders: {
        description: 'നിങ്ങൾ എന്താണ് ചെയ്തത് വിവരിക്കുക...',
        crop: 'ഏത് വിള?'
      }
    }
  };

  const activityIcons = {
    sowing: Sprout,
    irrigation: Droplets,
    pest: Bug,
    fertilizer: FlaskConical
  };

  const activityColors = {
    sowing: 'from-green-400 to-green-500',
    irrigation: 'from-blue-400 to-blue-500',
    pest: 'from-red-400 to-red-500',
    fertilizer: 'from-yellow-400 to-yellow-500'
  };

  const handleSaveActivity = () => {
    if (!newActivity.description.trim()) return;

    const activity: Activity = {
      id: activities.length + 1,
      type: newActivity.type,
      description: newActivity.description,
      date: new Date(),
      crop: newActivity.crop || undefined
    };

    setActivities([activity, ...activities]);
    setNewActivity({ type: 'sowing', description: '', crop: '' });
    setShowAddForm(false);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <div className="bg-white rounded-2xl shadow-lg">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-t-2xl">
          <h1 className="text-2xl font-bold mb-2">{texts[language].title}</h1>
          <p className="text-purple-100">{texts[language].subtitle}</p>
        </div>

        <div className="p-6">
          {/* Add Activity Button */}
          {!showAddForm && (
            <button
              onClick={() => setShowAddForm(true)}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center justify-center mb-8"
            >
              <Plus className="w-5 h-5 mr-2" />
              {texts[language].addActivity}
            </button>
          )}

          {/* Add Activity Form */}
          {showAddForm && (
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {texts[language].activityType}
                  </label>
                  <select
                    value={newActivity.type}
                    onChange={(e) => setNewActivity({ ...newActivity, type: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    {Object.entries(texts[language].types).map(([key, value]) => (
                      <option key={key} value={key}>{value}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {texts[language].crop}
                  </label>
                  <input
                    type="text"
                    value={newActivity.crop}
                    onChange={(e) => setNewActivity({ ...newActivity, crop: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder={texts[language].placeholders.crop}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {texts[language].description}
                </label>
                <textarea
                  value={newActivity.description}
                  onChange={(e) => setNewActivity({ ...newActivity, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 h-24"
                  placeholder={texts[language].placeholders.description}
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleSaveActivity}
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-3 px-6 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200"
                >
                  {texts[language].save}
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  {texts[language].cancel}
                </button>
              </div>
            </div>
          )}

          {/* Activities Timeline */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <Clock className="w-6 h-6 mr-2" />
              {texts[language].recentActivities}
            </h2>

            {activities.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                {texts[language].noActivities}
              </div>
            ) : (
              <div className="space-y-4">
                {activities.map((activity) => {
                  const IconComponent = activityIcons[activity.type];
                  const colorClass = activityColors[activity.type];
                  
                  return (
                    <div key={activity.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
                      <div className={`w-12 h-12 bg-gradient-to-br ${colorClass} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-800">
                              {texts[language].types[activity.type]}
                              {activity.crop && (
                                <span className="text-sm text-gray-600 ml-2">
                                  ({activity.crop})
                                </span>
                              )}
                            </h3>
                            <p className="text-gray-600 mt-1">{activity.description}</p>
                          </div>
                          <div className="text-sm text-gray-500 flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {activity.date.toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityTracker;