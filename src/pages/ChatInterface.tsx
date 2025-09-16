import React, { useState } from 'react';
import { Send, Mic, Globe } from 'lucide-react';

interface ChatInterfaceProps {
  language: 'en' | 'ml';
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ language }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: language === 'en' 
        ? "Hello! I'm your Krishi Sakhi assistant. How can I help you with your farming today?" 
        : "ഹലോ! ഞാൻ നിങ്ങളുടെ കൃഷി സഖി അസിസ്റ്റന്റാണ്. ഇന്ന് നിങ്ങളുടെ കൃഷിയുമായി ബന്ധപ്പെട്ട് എങ്ങനെ സഹായിക്കാം?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);

  const texts = {
    en: {
      title: 'Chat with Krishi Sakhi',
      subtitle: 'Ask questions about farming, crops, or get advice',
      placeholder: 'Type your message...',
      send: 'Send',
      voice: 'Voice Input',
      examples: [
        'How do I protect my tomatoes from pests?',
        'When should I plant rice?',
        'What fertilizer is best for coconut trees?'
      ]
    },
    ml: {
      title: 'കൃഷി സഖിയുമായി ചാറ്റ് ചെയ്യുക',
      subtitle: 'കൃഷി, വിളകൾ, അല്ലെങ്കിൽ ഉപദേശം എന്നിവയെ കുറിച്ച് ചോദ്യങ്ങൾ ചോദിക്കുക',
      placeholder: 'നിങ്ങളുടെ സന്ദേശം ടൈപ്പ് ചെയ്യുക...',
      send: 'അയക്കുക',
      voice: 'വോയ്സ് ഇൻപുട്ട്',
      examples: [
        'എന്റെ തക്കാളി കീടങ്ങളിൽ നിന്ന് എങ്ങനെ സംരക്ഷിക്കാം?',
        'നെല്ല് എപ്പോൾ നടണം?',
        'തെങ്ങിന് ഏറ്റവും നല്ല വളം ഏതാണ്?'
      ]
    }
  };

  const sampleResponses = {
    en: [
      "Based on your location, I recommend using neem oil spray for pest control. Apply it in the evening for best results.",
      "For rice planting in your region, the ideal time is during the monsoon season. Make sure the soil is well-prepared.",
      "For coconut trees, organic compost mixed with potash works best. Apply twice a year around the base of the tree."
    ],
    ml: [
      "നിങ്ങളുടെ പ്രദേശത്തെ അടിസ്ഥാനമാക്കി, കീടനിയന്ത്രണത്തിന് വേപ്പെണ്ണ സ്പ്രേ ഉപയോഗിക്കാൻ ശുപാർശ ചെയ്യുന്നു. മികച്ച ഫലങ്ങൾക്ക് വൈകുന്നേരം പ്രയോഗിക്കുക.",
      "നിങ്ങളുടെ പ്രദേശത്ത് നെല്ല് നടാൻ അനുയോജ്യമായ സമയം മൺസൂൺ കാലമാണ്. മണ്ണ് നന്നായി തയ്യാറാക്കിയിട്ടുണ്ടെന്ന് ഉറപ്പാക്കുക.",
      "തെങ്ങുകൾക്ക്, പൊട്ടാഷ് കലർത്തിയ ജൈവിക കമ്പോസ്റ്റ് മികച്ചതാണ്. മരത്തിന്റെ അടിയിൽ വർഷത്തിൽ രണ്ടുതവണ പ്രയോഗിക്കുക."
    ]
  };

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const randomResponse = sampleResponses[language][Math.floor(Math.random() * sampleResponses[language].length)];
      const aiMessage: Message = {
        id: messages.length + 2,
        text: randomResponse,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);

    setInputText('');
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    // Voice input simulation
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        setInputText(texts[language].examples[0]);
      }, 2000);
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <div className="bg-white rounded-2xl shadow-lg h-[600px] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-t-2xl">
          <h1 className="text-xl font-bold">{texts[language].title}</h1>
          <p className="text-green-100">{texts[language].subtitle}</p>
        </div>

        {/* Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'text-green-100' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Examples */}
        <div className="px-6 py-3 bg-gray-50 border-t">
          <p className="text-sm text-gray-600 mb-2 font-medium">
            {language === 'en' ? 'Try asking:' : 'ഇത് ചോദിച്ച് നോക്കൂ:'}
          </p>
          <div className="flex flex-wrap gap-2">
            {texts[language].examples.map((example, index) => (
              <button
                key={index}
                onClick={() => setInputText(example)}
                className="text-sm bg-white border border-gray-200 rounded-full px-3 py-1 hover:bg-green-50 hover:border-green-200 transition-colors"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-6 border-t">
          <div className="flex space-x-4">
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder={texts[language].placeholder}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 pr-12"
              />
              <button
                onClick={toggleVoiceInput}
                className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full transition-colors ${
                  isListening ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-green-500'
                }`}
              >
                <Mic className={`w-5 h-5 ${isListening ? 'animate-pulse' : ''}`} />
              </button>
            </div>
            <button
              onClick={sendMessage}
              disabled={!inputText.trim()}
              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;