import React, { useState } from 'react';
import { Users, Plus, ThumbsUp, MessageCircle, Camera, Mic, Send, Filter } from 'lucide-react';

interface CommunityProps {
  language: 'en' | 'ml';
}

interface Post {
  id: number;
  author: string;
  location: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: Date;
  category: string;
  hasLiked: boolean;
}

const Community: React.FC<CommunityProps> = ({ language }) => {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      author: language === 'en' ? 'Ravi Kumar' : 'രവി കുമാർ',
      location: language === 'en' ? 'Wayanad, Kerala' : 'വയനാട്, കേരളം',
      content: language === 'en' 
        ? 'My tomato plants are showing yellow leaves. Has anyone faced this issue? Please advise.'
        : 'എന്റെ തക്കാളി ചെടികളിൽ മഞ്ഞ ഇലകൾ കാണുന്നു. ആരെങ്കിലും ഈ പ്രശ്നം നേരിട്ടിട്ടുണ്ടോ? ദയവായി ഉപദേശിക്കുക.',
      image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=400',
      likes: 12,
      comments: 8,
      timestamp: new Date('2024-01-18T10:30:00'),
      category: 'tomato',
      hasLiked: false
    },
    {
      id: 2,
      author: language === 'en' ? 'Maya Devi' : 'മായാ ദേവി',
      location: language === 'en' ? 'Kottayam, Kerala' : 'കോട്ടയം, കേരളം',
      content: language === 'en' 
        ? 'Great harvest this season! Organic farming really works. Here are my coconuts.'
        : 'ഈ സീസൺ മികച്ച വിളവ്! ജൈവ കൃഷി ശരിക്കും പ്രവർത്തിക്കുന്നു. ഇതാ എന്റെ തെങ്ങുകൾ.',
      image: 'https://images.pexels.com/photos/161056/coconut-palm-tree-nature-tropical-161056.jpeg?auto=compress&cs=tinysrgb&w=400',
      likes: 25,
      comments: 15,
      timestamp: new Date('2024-01-17T14:20:00'),
      category: 'coconut',
      hasLiked: true
    },
    {
      id: 3,
      author: language === 'en' ? 'Suresh Nair' : 'സുരേഷ് നായർ',
      location: language === 'en' ? 'Thrissur, Kerala' : 'തൃശ്ശൂർ, കേരളം',
      content: language === 'en' 
        ? 'Anyone know where to get quality banana saplings in Thrissur district?'
        : 'തൃശ്ശൂർ ജില്ലയിൽ നിന്ന് നല്ല വാഴത്തൈകൾ എവിടെ കിട്ടുമെന്ന് ആർക്കെങ്കിലും അറിയാമോ?',
      likes: 7,
      comments: 12,
      timestamp: new Date('2024-01-16T09:15:00'),
      category: 'banana',
      hasLiked: false
    }
  ]);

  const [newPost, setNewPost] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showNewPostForm, setShowNewPostForm] = useState(false);

  const texts = {
    en: {
      title: 'Farmer Community',
      subtitle: 'Connect, share experiences, and learn from fellow farmers',
      newPost: 'Share Your Experience',
      writePost: 'What\'s happening in your farm?',
      post: 'Post',
      cancel: 'Cancel',
      like: 'Like',
      comment: 'Comment',
      share: 'Share',
      categories: {
        all: 'All Posts',
        tomato: 'Tomato Growers',
        coconut: 'Coconut Farmers',
        banana: 'Banana Cultivators',
        rice: 'Rice Farmers',
        general: 'General Discussion'
      },
      ago: 'ago',
      filters: 'Filter by crop:',
      addPhoto: 'Add Photo',
      addVoice: 'Voice Note'
    },
    ml: {
      title: 'കർഷക സമൂഹം',
      subtitle: 'ബന്ധപ്പെടുക, അനുഭവങ്ങൾ പങ്കിടുക, സഹ കർഷകരിൽ നിന്ന് പഠിക്കുക',
      newPost: 'നിങ്ങളുടെ അനുഭവം പങ്കിടുക',
      writePost: 'നിങ്ങളുടെ കൃഷിയിൽ എന്താണ് സംഭവിക്കുന്നത്?',
      post: 'പോസ്റ്റ് ചെയ്യുക',
      cancel: 'റദ്ദാക്കുക',
      like: 'ഇഷ്ടം',
      comment: 'കമന്റ്',
      share: 'പങ്കിടുക',
      categories: {
        all: 'എല്ലാ പോസ്റ്റുകളും',
        tomato: 'തക്കാളി കർഷകർ',
        coconut: 'തെങ്ങ് കർഷകർ',
        banana: 'വാഴ കർഷകർ',
        rice: 'നെല്ല് കർഷകർ',
        general: 'പൊതു ചർച്ച'
      },
      ago: 'മുമ്പ്',
      filters: 'വിള പ്രകാരം ഫിൽട്ടർ:',
      addPhoto: 'ഫോട്ടോ ചേർക്കുക',
      addVoice: 'വോയ്സ് നോട്ട്'
    }
  };

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            likes: post.hasLiked ? post.likes - 1 : post.likes + 1,
            hasLiked: !post.hasLiked 
          }
        : post
    ));
  };

  const handleNewPost = () => {
    if (!newPost.trim()) return;

    const post: Post = {
      id: posts.length + 1,
      author: language === 'en' ? 'You' : 'നിങ്ങൾ',
      location: language === 'en' ? 'Your Location' : 'നിങ്ങളുടെ സ്ഥലം',
      content: newPost,
      likes: 0,
      comments: 0,
      timestamp: new Date(),
      category: 'general',
      hasLiked: false
    };

    setPosts([post, ...posts]);
    setNewPost('');
    setShowNewPostForm(false);
  };

  const getTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days}d ${texts[language].ago}`;
    } else {
      return `${hours}h ${texts[language].ago}`;
    }
  };

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
          <Users className="w-8 h-8 mr-3" />
          {texts[language].title}
        </h1>
        <p className="text-gray-600">{texts[language].subtitle}</p>
      </div>

      {/* Category Filters */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <Filter className="w-5 h-5 mr-2" />
            {texts[language].filters}
          </h3>
          <button
            onClick={() => setShowNewPostForm(true)}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            {texts[language].newPost}
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.entries(texts[language].categories).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedCategory === key
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      {/* New Post Form */}
      {showNewPostForm && (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="mb-4">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder={texts[language].writePost}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 h-24 resize-none"
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex space-x-4">
              <button className="flex items-center text-gray-600 hover:text-green-600 transition-colors">
                <Camera className="w-5 h-5 mr-2" />
                {texts[language].addPhoto}
              </button>
              <button className="flex items-center text-gray-600 hover:text-green-600 transition-colors">
                <Mic className="w-5 h-5 mr-2" />
                {texts[language].addVoice}
              </button>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowNewPostForm(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                {texts[language].cancel}
              </button>
              <button
                onClick={handleNewPost}
                className="px-6 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center"
              >
                <Send className="w-4 h-4 mr-2" />
                {texts[language].post}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Posts Feed */}
      <div className="space-y-6">
        {filteredPosts.map((post) => (
          <div key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Post Header */}
            <div className="p-6 pb-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {post.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{post.author}</h4>
                    <p className="text-sm text-gray-500">{post.location}</p>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {getTimeAgo(post.timestamp)}
                </div>
              </div>

              {/* Post Content */}
              <p className="text-gray-800 mb-4">{post.content}</p>

              {/* Post Image */}
              {post.image && (
                <div className="mb-4 rounded-xl overflow-hidden">
                  <img
                    src={post.image}
                    alt="Post content"
                    className="w-full h-64 object-cover"
                  />
                </div>
              )}

              {/* Post Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-6">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center space-x-2 transition-colors ${
                      post.hasLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                    }`}
                  >
                    <ThumbsUp className={`w-5 h-5 ${post.hasLiked ? 'fill-current' : ''}`} />
                    <span>{post.likes} {texts[language].like}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span>{post.comments} {texts[language].comment}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <Users className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-lg font-medium mb-2">
            {language === 'en' ? 'No posts found' : 'പോസ്റ്റുകൾ കണ്ടെത്തിയില്ല'}
          </p>
          <p>
            {language === 'en' ? 'Be the first to share your farming experience!' : 'നിങ്ങളുടെ കൃഷി അനുഭവം പങ്കിടുന്ന ആദ്യത്തെയാൾ ആകൂ!'}
          </p>
        </div>
      )}
    </div>
  );
};

export default Community;