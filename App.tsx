import React, { useState } from 'react';
import { Search, Loader2, Twitter, Sparkles } from 'lucide-react';
import { searchTweets } from './services/twitterService';
import { analyzeTweetsWithDeepSeek } from './services/aiService';
import { AIAnalysisResult } from './types';
import HeatGauge from './components/HeatGauge';
import AnalysisCard from './components/AnalysisCard';
import AccountCard from './components/AccountCard';

const App: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    setLoading(true);
    setError(null);
    setAnalysis(null);
    setStatusMessage('Searching Twitter API...');

    try {
      // 1. Fetch Tweets
      const tweets = await searchTweets(keyword);
      
      if (tweets.length === 0) {
        throw new Error("No tweets found for this keyword. Try a different term.");
      }

      // 2. Analyze with AI
      setStatusMessage(`Analyzing ${tweets.length} tweets with DeepSeek AI...`);
      const result = await analyzeTweetsWithDeepSeek(tweets, keyword);
      
      setAnalysis(result);

    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
      setStatusMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Twitter className="w-5 h-5 text-white fill-current" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              TweetPulse AI
            </h1>
          </div>
          <div className="text-xs text-slate-400 hidden sm:block">
            Powered by RapidAPI & DeepSeek
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Discover what's trending
            </h2>
            <p className="text-slate-500">
              Enter a keyword to get an instant AI-generated summary of the conversation, key influencers, and topic heat.
            </p>
          </div>

          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-4 bg-white border border-slate-200 rounded-2xl leading-5 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
              placeholder="Enter a keyword (e.g., 'Bitcoin', 'Taylor Swift', 'AI')"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <button
              type="submit"
              disabled={loading || !keyword}
              className="absolute inset-y-2 right-2 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Analyze <Sparkles className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
          
          {loading && (
            <div className="text-center mt-4 text-sm text-blue-600 animate-pulse">
              {statusMessage}
            </div>
          )}

          {error && (
            <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 text-sm text-center">
              {error}
            </div>
          )}
        </div>

        {/* Results Section */}
        {analysis && !loading && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Top Row: Heat & Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <HeatGauge score={analysis.heatScore} />
              </div>
              <div className="lg:col-span-2">
                <AnalysisCard summary={analysis.summary} />
              </div>
            </div>

            {/* Key Accounts Section */}
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="bg-indigo-100 text-indigo-700 p-1 rounded">@</span> 
                Key Voices & Opinions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {analysis.keyAccounts.map((account, idx) => (
                  <AccountCard key={`${account.username}-${idx}`} account={account} />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
