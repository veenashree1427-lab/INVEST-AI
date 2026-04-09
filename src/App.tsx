/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { RiskProfileForm } from '@/components/RiskProfileForm';
import { Dashboard } from '@/components/Dashboard';
import { AIChat } from '@/components/AIChat';
import { FinancialDisclaimer } from '@/components/FinancialDisclaimer';
import { marketService } from '@/services/marketService';
import { aiService } from '@/services/aiService';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, PieChart as PieChartIcon, MessageSquare, LayoutDashboard, LogOut, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [userProfile, setUserProfile] = useState<any>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [marketTrending, setMarketTrending] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'chat'>('dashboard');
  const [hasAcceptedDisclaimer, setHasAcceptedDisclaimer] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('investai_disclaimer_accepted');
    if (accepted) setHasAcceptedDisclaimer(true);
    
    const fetchMarketData = async () => {
      const trending = await marketService.getTrendingAssets();
      setMarketTrending(trending);
    };
    fetchMarketData();
  }, []);

  const handleAcceptDisclaimer = () => {
    setHasAcceptedDisclaimer(true);
    localStorage.setItem('investai_disclaimer_accepted', 'true');
  };

  const handleProfileSubmit = async (data: any) => {
    setIsLoading(true);
    setUserProfile(data);
    try {
      const result = await aiService.generateRecommendations(data, marketTrending);
      setAnalysis(result);
    } catch (error) {
      console.error('Failed to generate recommendations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setUserProfile(null);
    setAnalysis(null);
    setActiveTab('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
      {!hasAcceptedDisclaimer && <FinancialDisclaimer onAccept={handleAcceptDisclaimer} />}
      
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <TrendingUp className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              InvestAI
            </span>
          </div>

          {userProfile && (
            <div className="flex items-center gap-4">
              <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                <Button
                  variant={activeTab === 'dashboard' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setActiveTab('dashboard')}
                  className={activeTab === 'dashboard' ? 'bg-white shadow-sm' : ''}
                >
                  <LayoutDashboard className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
                <Button
                  variant={activeTab === 'chat' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setActiveTab('chat')}
                  className={activeTab === 'chat' ? 'bg-white shadow-sm' : ''}
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  AI Assistant
                </Button>
              </nav>
              <Button variant="ghost" size="icon" onClick={handleReset} title="Reset Profile">
                <RefreshCw className="w-5 h-5 text-slate-500" />
              </Button>
            </div>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {!userProfile ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl mx-auto"
            >
              <div className="text-center mb-12">
                <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
                  Smart Investing, <span className="text-indigo-600">AI-Powered.</span>
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                  Get professional-grade investment recommendations tailored to your unique risk profile and financial goals.
                </p>
              </div>
              <RiskProfileForm onSubmit={handleProfileSubmit} />
            </motion.div>
          ) : isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8 max-w-6xl mx-auto"
            >
              <div className="flex flex-col items-center justify-center py-20 space-y-6">
                <div className="relative">
                  <div className="w-20 h-20 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <TrendingUp className="w-8 h-8 text-indigo-600" />
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-slate-800">Analyzing Market Data...</h2>
                  <p className="text-slate-500 mt-2">Our AI is crafting your personalized investment strategy.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Skeleton className="h-32 w-full rounded-xl" />
                <Skeleton className="h-32 w-full rounded-xl" />
                <Skeleton className="h-32 w-full rounded-xl" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Skeleton className="h-[400px] w-full rounded-xl" />
                <Skeleton className="h-[400px] w-full rounded-xl" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-7xl mx-auto"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">Welcome back, {userProfile.name}</h2>
                  <p className="text-slate-500">Here is your customized investment strategy based on your {userProfile.riskTolerance} risk profile.</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="md:hidden" onClick={() => setActiveTab(activeTab === 'dashboard' ? 'chat' : 'dashboard')}>
                    {activeTab === 'dashboard' ? <MessageSquare className="w-4 h-4 mr-2" /> : <LayoutDashboard className="w-4 h-4 mr-2" />}
                    {activeTab === 'dashboard' ? 'Chat' : 'Dashboard'}
                  </Button>
                </div>
              </div>

              {activeTab === 'dashboard' ? (
                <Dashboard analysis={analysis} marketTrending={marketTrending} />
              ) : (
                <div className="max-w-4xl mx-auto">
                  <AIChat userContext={{ profile: userProfile, analysis }} />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="text-indigo-600 w-6 h-6" />
                <span className="text-xl font-bold tracking-tight text-slate-900">InvestAI</span>
              </div>
              <p className="text-slate-500 max-w-sm">
                Empowering individual investors with institutional-grade AI analysis and personalized portfolio strategies.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Platform</h4>
              <ul className="space-y-2 text-slate-500 text-sm">
                <li>Market Analysis</li>
                <li>Risk Profiling</li>
                <li>Portfolio Optimization</li>
                <li>AI Assistant</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-500 text-sm">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Financial Disclaimer</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-100 mt-12 pt-8 text-center text-slate-400 text-xs">
            © 2026 InvestAI Technologies. All rights reserved. For educational purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}

