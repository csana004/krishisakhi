import React from 'react';
import { TrendingUp, Shield, Heart, AlertTriangle, CreditCard, Phone } from 'lucide-react';

interface KrishiLedgerProps {
  language: 'en' | 'ml';
}

const KrishiLedger: React.FC<KrishiLedgerProps> = ({ language }) => {
  const texts = {
    en: {
      title: 'Krishi-Ledger',
      subtitle: 'Your Digital Farming Asset Tracker',
      cropHealth: 'Crop Health Score',
      sustainability: 'Sustainability Score',
      creditReadiness: 'Credit Readiness',
      riskAlerts: 'Risk Alerts',
      applyInsurance: 'Apply for Insurance',
      viewDetails: 'View Details',
      alerts: {
        flood: 'Your paddy crop is at flood risk. Apply insurance now.',
        pest: 'Pest activity detected in your region. Monitor closely.',
        market: 'Favorable market conditions for your tomato crop.'
      },
      stats: {
        totalCrops: 'Total Crops',
        activeFarms: 'Active Farms',
        insuranceCoverage: 'Insurance Coverage',
        marketValue: 'Estimated Market Value'
      },
      banks: 'Partner Banks & Insurance',
      contact: 'Contact for Loan'
    },
    ml: {
      title: 'കൃഷി-ലെഡ്ജർ',
      subtitle: 'നിങ്ങളുടെ ഡിജിറ്റൽ കൃഷി അസറ്റ് ട്രാക്കർ',
      cropHealth: 'വിള ആരോഗ്യ സ്കോർ',
      sustainability: 'സുസ്ഥിരതാ സ്കോർ',
      creditReadiness: 'വായ്പാ യോഗ്യത',
      riskAlerts: 'റിസ്ക് അലർട്ടുകൾ',
      applyInsurance: 'ഇൻഷുറൻസ് അപേക്ഷിക്കുക',
      viewDetails: 'വിശദാംശങ്ങൾ കാണുക',
      alerts: {
        flood: 'നിങ്ങളുടെ നെല്ല് വിളയ്ക്ക് വെള്ളപ്പൊക്ക അപകടസാധ്യത ഉണ്ട്. ഇപ്പോൾ ഇൻഷുറൻസ് അപേക്ഷിക്കുക.',
        pest: 'നിങ്ങളുടെ പ്രദേശത്ത് കീടപ്രവർത്തനം കണ്ടെത്തി. സൂക്ഷ്മമായി നിരീക്ഷിക്കുക.',
        market: 'നിങ്ങളുടെ തക്കാളി വിളയ്ക്ക് അനുകൂലമായ മാർക്കറ്റ് സാഹചര്യങ്ങൾ.'
      },
      stats: {
        totalCrops: 'മൊത്തം വിളകൾ',
        activeFarms: 'സജീവ ഫാമുകൾ',
        insuranceCoverage: 'ഇൻഷുറൻസ് കവറേജ്',
        marketValue: 'കണക്കാക്കിയ മാർക്കറ്റ് മൂല്യം'
      },
      banks: 'പാർട്ണർ ബാങ്കുകളും ഇൻഷുറൻസും',
      contact: 'വായ്പയ്ക്കായി ബന്ധപ്പെടുക'
    }
  };

  const scoreData = [
    {
      title: texts[language].cropHealth,
      score: 85,
      icon: Heart,
      color: 'from-green-400 to-green-500',
      description: language === 'en' ? 'Excellent crop health' : 'മികച്ച വിള ആരോഗ്യം'
    },
    {
      title: texts[language].sustainability,
      score: 72,
      icon: Shield,
      color: 'from-blue-400 to-blue-500',
      description: language === 'en' ? 'Good sustainable practices' : 'നല്ല സുസ്ഥിര രീതികൾ'
    },
    {
      title: texts[language].creditReadiness,
      score: 78,
      icon: TrendingUp,
      color: 'from-purple-400 to-purple-500',
      description: language === 'en' ? 'Ready for credit application' : 'വായ്പാ അപേക്ഷയ്ക്ക് തയ്യാർ'
    }
  ];

  const riskAlerts = [
    {
      id: 1,
      type: 'high',
      message: texts[language].alerts.flood,
      icon: AlertTriangle,
      actionText: texts[language].applyInsurance
    },
    {
      id: 2,
      type: 'medium',
      message: texts[language].alerts.pest,
      icon: AlertTriangle,
      actionText: texts[language].viewDetails
    },
    {
      id: 3,
      type: 'low',
      message: texts[language].alerts.market,
      icon: TrendingUp,
      actionText: texts[language].viewDetails
    }
  ];

  const alertColors = {
    high: 'from-red-500 to-red-600 border-red-200',
    medium: 'from-yellow-500 to-yellow-600 border-yellow-200',
    low: 'from-green-500 to-green-600 border-green-200'
  };

  const stats = [
    { label: texts[language].stats.totalCrops, value: '8', icon: '🌱' },
    { label: texts[language].stats.activeFarms, value: '3', icon: '🏡' },
    { label: texts[language].stats.insuranceCoverage, value: '75%', icon: '🛡️' },
    { label: texts[language].stats.marketValue, value: '₹2.4L', icon: '💰' }
  ];

  const banks = [
    { name: 'SBI Agri Loans', phone: '+91-1800-425-3800', type: 'Bank' },
    { name: 'HDFC Kisan Credit', phone: '+91-1800-267-4332', type: 'Bank' },
    { name: 'ICICI Crop Insurance', phone: '+91-1800-266-0123', type: 'Insurance' },
    { name: 'Bajaj Allianz Fasal', phone: '+91-1800-209-5858', type: 'Insurance' }
  ];

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{texts[language].title}</h1>
        <p className="text-gray-600">{texts[language].subtitle}</p>
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {scoreData.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-800">{item.score}%</div>
                  <div className="text-sm text-gray-600">{item.description}</div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`bg-gradient-to-r ${item.color} h-3 rounded-full transition-all duration-300`}
                  style={{ width: `${item.score}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats Overview */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Alerts */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <AlertTriangle className="w-6 h-6 mr-2" />
          {texts[language].riskAlerts}
        </h2>
        <div className="space-y-4">
          {riskAlerts.map((alert) => {
            const IconComponent = alert.icon;
            const colorClass = alertColors[alert.type];
            
            return (
              <div key={alert.id} className={`bg-gradient-to-r ${colorClass} rounded-xl p-1 shadow-lg`}>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <IconComponent className="w-5 h-5 text-gray-600 mt-1" />
                      <div className="flex-1">
                        <p className="text-gray-800 font-medium">{alert.message}</p>
                      </div>
                    </div>
                    <button className={`bg-gradient-to-r ${colorClass} text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity ml-4`}>
                      {alert.actionText}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Partner Banks & Insurance */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <CreditCard className="w-6 h-6 mr-2" />
          {texts[language].banks}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {banks.map((bank, index) => (
            <div key={index} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">{bank.name}</h3>
                  <p className="text-sm text-gray-600">{bank.type}</p>
                </div>
                <a
                  href={`tel:${bank.phone}`}
                  className="flex items-center bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {texts[language].contact}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KrishiLedger;