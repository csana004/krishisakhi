import React, { useState } from 'react';
import { Bell, Clock, Calendar, Plus, Trash2, Check } from 'lucide-react';

interface RemindersProps {
  language: 'en' | 'ml';
}

interface Reminder {
  id: number;
  title: string;
  description: string;
  type: 'crop' | 'scheme' | 'insurance' | 'market';
  dueDate: Date;
  completed: boolean;
}

const Reminders: React.FC<RemindersProps> = ({ language }) => {
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: 1,
      title: language === 'en' ? 'Water the tomato field' : 'തക്കാളി വയലിൽ വെള്ളം കൊടുക്കുക',
      description: language === 'en' ? 'Morning irrigation for tomato crop' : 'തക്കാളി വിളയ്ക്ക് രാവിലെ വെള്ളം കൊടുക്കുക',
      type: 'crop',
      dueDate: new Date('2024-01-20'),
      completed: false
    },
    {
      id: 2,
      title: language === 'en' ? 'PM-KISAN scheme deadline' : 'പിഎം-കിസാൻ പദ്ധതി അവസാന തീയതി',
      description: language === 'en' ? 'Submit documents for PM-KISAN benefit' : 'പിഎം-കിസാൻ ആനുകൂల്യത്തിനുള്ള രേഖകൾ സമർപ്പിക്കുക',
      type: 'scheme',
      dueDate: new Date('2024-01-25'),
      completed: false
    },
    {
      id: 3,
      title: language === 'en' ? 'Crop insurance renewal' : 'വിള ഇൻഷുറൻസ് പുതുക്കൽ',
      description: language === 'en' ? 'Renew crop insurance before expiry' : 'കാലഹരണപ്പെടുന്നതിന് മുമ്പ് വിള ഇൻഷുറൻസ് പുതുക്കുക',
      type: 'insurance',
      dueDate: new Date('2024-01-30'),
      completed: true
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newReminder, setNewReminder] = useState({
    title: '',
    description: '',
    type: 'crop' as const,
    dueDate: ''
  });

  const texts = {
    en: {
      title: 'Reminders & Alerts',
      subtitle: 'Never miss important farming tasks',
      addReminder: 'Add New Reminder',
      reminderTitle: 'Reminder Title',
      description: 'Description',
      type: 'Type',
      dueDate: 'Due Date',
      save: 'Save Reminder',
      cancel: 'Cancel',
      markComplete: 'Mark Complete',
      delete: 'Delete',
      types: {
        crop: 'Crop Care',
        scheme: 'Government Scheme',
        insurance: 'Insurance',
        market: 'Market'
      },
      status: {
        pending: 'Pending',
        completed: 'Completed',
        overdue: 'Overdue'
      }
    },
    ml: {
      title: 'ഓർമ്മപ്പെടുത്തലുകളും അറിയിപ്പുകളും',
      subtitle: 'പ്രധാനപ്പെട്ട കൃഷി പ്രവർത്തനങ്ങൾ നഷ്ടപ്പെടുത്തരുത്',
      addReminder: 'പുതിയ ഓർമ്മപ്പെടുത്തൽ ചേർക്കുക',
      reminderTitle: 'ഓർമ്മപ്പെടുത്തൽ തലക്കെട്ട്',
      description: 'വിവരണം',
      type: 'തരം',
      dueDate: 'അവസാന തീയതി',
      save: 'ഓർമ്മപ്പെടുത്തൽ സേവ് ചെയ്യുക',
      cancel: 'റദ്ദാക്കുക',
      markComplete: 'പൂർത്തിയായി അടയാളപ്പെടുത്തുക',
      delete: 'ഇല്ലാതാക്കുക',
      types: {
        crop: 'വിള പരിപാലനം',
        scheme: 'സർക്കാർ പദ്ധതി',
        insurance: 'ഇൻഷുറൻസ്',
        market: 'മാർക്കറ്റ്'
      },
      status: {
        pending: 'കാത്തിരിപ്പിൽ',
        completed: 'പൂർത്തിയായി',
        overdue: 'കാലഹരണപ്പെട്ടു'
      }
    }
  };

  const typeColors = {
    crop: 'from-green-500 to-green-600',
    scheme: 'from-blue-500 to-blue-600',
    insurance: 'from-purple-500 to-purple-600',
    market: 'from-orange-500 to-orange-600'
  };

  const handleSaveReminder = () => {
    if (!newReminder.title.trim() || !newReminder.dueDate) return;

    const reminder: Reminder = {
      id: reminders.length + 1,
      title: newReminder.title,
      description: newReminder.description,
      type: newReminder.type,
      dueDate: new Date(newReminder.dueDate),
      completed: false
    };

    setReminders([reminder, ...reminders]);
    setNewReminder({ title: '', description: '', type: 'crop', dueDate: '' });
    setShowAddForm(false);
  };

  const toggleComplete = (id: number) => {
    setReminders(reminders.map(reminder =>
      reminder.id === id ? { ...reminder, completed: !reminder.completed } : reminder
    ));
  };

  const deleteReminder = (id: number) => {
    setReminders(reminders.filter(reminder => reminder.id !== id));
  };

  const getStatus = (reminder: Reminder) => {
    if (reminder.completed) return 'completed';
    if (reminder.dueDate < new Date()) return 'overdue';
    return 'pending';
  };

  const statusColors = {
    pending: 'text-yellow-600 bg-yellow-50',
    completed: 'text-green-600 bg-green-50',
    overdue: 'text-red-600 bg-red-50'
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <div className="bg-white rounded-2xl shadow-lg">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-6 rounded-t-2xl">
          <h1 className="text-2xl font-bold mb-2 flex items-center">
            <Bell className="w-7 h-7 mr-3" />
            {texts[language].title}
          </h1>
          <p className="text-indigo-100">{texts[language].subtitle}</p>
        </div>

        <div className="p-6">
          {/* Add Reminder Button */}
          {!showAddForm && (
            <button
              onClick={() => setShowAddForm(true)}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center justify-center mb-8"
            >
              <Plus className="w-5 h-5 mr-2" />
              {texts[language].addReminder}
            </button>
          )}

          {/* Add Reminder Form */}
          {showAddForm && (
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {texts[language].reminderTitle}
                  </label>
                  <input
                    type="text"
                    value={newReminder.title}
                    onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {texts[language].type}
                  </label>
                  <select
                    value={newReminder.type}
                    onChange={(e) => setNewReminder({ ...newReminder, type: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    {Object.entries(texts[language].types).map(([key, value]) => (
                      <option key={key} value={key}>{value}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {texts[language].description}
                </label>
                <textarea
                  value={newReminder.description}
                  onChange={(e) => setNewReminder({ ...newReminder, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 h-20"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {texts[language].dueDate}
                </label>
                <input
                  type="date"
                  value={newReminder.dueDate}
                  onChange={(e) => setNewReminder({ ...newReminder, dueDate: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleSaveReminder}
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

          {/* Reminders List */}
          <div className="space-y-4">
            {reminders.map((reminder) => {
              const status = getStatus(reminder);
              const statusColorClass = statusColors[status];
              const typeColorClass = typeColors[reminder.type];

              return (
                <div key={reminder.id} className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${statusColorClass}`}>
                          {texts[language].status[status]}
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${typeColorClass}`}>
                          {texts[language].types[reminder.type]}
                        </div>
                      </div>
                      <h3 className={`text-lg font-semibold mb-1 ${reminder.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                        {reminder.title}
                      </h3>
                      <p className="text-gray-600 mb-3">{reminder.description}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        {reminder.dueDate.toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => toggleComplete(reminder.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          reminder.completed 
                            ? 'bg-green-100 text-green-600' 
                            : 'bg-gray-200 text-gray-600 hover:bg-green-100 hover:text-green-600'
                        }`}
                      >
                        <Check className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => deleteReminder(reminder.id)}
                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reminders;