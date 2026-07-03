/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import PredictorForm from './components/PredictorForm';
import DashboardSection from './components/DashboardSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import { PredictionResult, DashboardStats } from './types';
import { GraduationCap, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [modelInfo, setModelInfo] = useState<any>(null);
  const [tweakValues, setTweakValues] = useState<any>(null);

  // Fetch stats and model metadata from Express API
  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
    }
  };

  const fetchModelInfo = async () => {
    try {
      const res = await fetch('/api/model-info');
      if (res.ok) {
        const data = await res.json();
        setModelInfo(data);
      }
    } catch (err) {
      console.error('Error fetching model metadata:', err);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchModelInfo();
  }, []);

  const handlePredictionComplete = (result: PredictionResult) => {
    // Refresh the dashboard stats automatically
    fetchStats();
  };

  const handleSelectPredictionForTweak = (pred: PredictionResult) => {
    setTweakValues(pred.input);
    setActiveTab('predictor');
    // Scroll to form smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8fafc] via-[#eff6ff] to-[#f8fafc] text-gray-800 flex flex-col font-sans">
      {/* Dynamic Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeSection setActiveTab={setActiveTab} modelInfo={modelInfo} />
        )}

        {activeTab === 'predictor' && (
          <PredictorForm 
            onPredictionComplete={handlePredictionComplete} 
            initialValues={tweakValues} 
          />
        )}

        {activeTab === 'dashboard' && (
          <DashboardSection 
            stats={stats} 
            onSelectPrediction={handleSelectPredictionForTweak} 
            onRefresh={fetchStats} 
          />
        )}

        {activeTab === 'about' && (
          <AboutSection />
        )}

        {activeTab === 'contact' && (
          <ContactSection />
        )}
      </main>

      {/* Footer Element */}
      <footer className="w-full border-t border-blue-50 bg-white/60 backdrop-blur-md py-8 mt-12 text-center text-xs text-gray-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center justify-center sm:justify-start space-x-2">
            <div className="h-6 w-6 rounded bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <GraduationCap className="h-3.5 w-3.5" />
            </div>
            <span className="font-bold text-gray-600">
              EduPredict Performance Engine
            </span>
          </div>
          <p className="font-sans">
            © {new Date().getFullYear()} EduPredict Inc. Licensed under Apache-2.0. Built with Scikit-learn and Gemini models.
          </p>
        </div>
      </footer>
    </div>
  );
}
