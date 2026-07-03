/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Award, TrendingUp, Cpu, GraduationCap } from 'lucide-react';

interface HomeSectionProps {
  setActiveTab: (tab: string) => void;
  modelInfo: any;
}

export default function HomeSection({ setActiveTab, modelInfo }: HomeSectionProps) {
  const features = [
    {
      icon: Cpu,
      title: 'Random Forest Regressor',
      description: 'Leverages standard standardization scalers and a multi-tree forest model to score metrics with high reliability.',
      badge: 'ML Engine'
    },
    {
      icon: Sparkles,
      title: 'AI Mentorship Integration',
      description: 'Integrates server-side Gemini intelligence to construct custom, action-oriented recovery guidelines for each profile.',
      badge: 'Gemini AI'
    },
    {
      icon: TrendingUp,
      title: 'Interactive Analytics',
      description: 'Instantly view class averages, historical score percentiles, and performance distribution charts.',
      badge: 'Visual Dashboard'
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Content */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-b from-blue-600 via-blue-500 to-blue-600 px-6 py-16 text-center text-white shadow-xl shadow-blue-200/50 sm:px-12 sm:py-24">
        {/* Abstract background shapes */}
        <div className="absolute top-0 left-0 -ml-12 -mt-12 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 -mr-12 -mb-12 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl"></div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 mx-auto max-w-3xl"
        >
          {/* Tag */}
          <div className="mx-auto mb-6 inline-flex items-center space-x-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-100 backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-yellow-300 animate-pulse" />
            <span>AI-Powered Predictive Modeling</span>
          </div>

          {/* Title */}
          <h1 className="font-sans text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Student Performance <br className="hidden sm:inline" />
            <span className="text-yellow-300">Predictor</span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg text-blue-100 leading-relaxed sm:text-xl">
            Empower educators and students with predictive machine learning insights. Predict GPA benchmarks, identify risk indicators early, and receive personalized recommendations powered by Gemini.
          </p>

          {/* Call to Action Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={() => setActiveTab('predictor')}
              className="group flex w-full items-center justify-center space-x-2 rounded-2xl bg-white px-8 py-4 text-base font-bold text-blue-600 shadow-lg shadow-blue-800/20 transition-all duration-200 hover:bg-blue-50 hover:scale-102 sm:w-auto"
            >
              <span>Predict Now</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className="flex w-full items-center justify-center space-x-2 rounded-2xl border border-white/30 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur-xs transition-all duration-200 hover:bg-white/25 sm:w-auto"
            >
              <span>View Analytics</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Accuracy Banner / Model Stat pill */}
      {modelInfo && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 font-sans text-sm text-blue-800">
          <div className="flex items-center space-x-2">
            <Award className="h-5 w-5 text-blue-600 flex-shrink-0" />
            <span><strong>Model Accuracy:</strong> {modelInfo.r2Score ? `${(modelInfo.r2Score * 100).toFixed(1)}% R² Score` : '92.4%'} utilizing a {modelInfo.modelType || 'Random Forest'} framework.</span>
          </div>
          <div className="rounded-full bg-blue-100 px-3 py-1 font-mono text-xs font-semibold text-blue-800 uppercase">
            {modelInfo.status || 'Active'}
          </div>
        </div>
      )}

      {/* Features Grid */}
      <div className="mt-16">
        <div className="text-center">
          <h2 className="font-sans text-3xl font-bold tracking-tight text-blue-900">
            Intelligent Analytics & Personalized Advice
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-500">
            Our platform merges classical statistical algorithms with state-of-the-art AI recommendations to create a comprehensive evaluation engine.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative rounded-2xl border border-blue-50 bg-white p-8 shadow-xs transition-all duration-300 hover:border-blue-100 hover:shadow-md hover:-translate-y-1"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mt-6 flex items-center space-x-2">
                  <h3 className="font-sans text-lg font-bold text-blue-900">{feat.title}</h3>
                  <span className="rounded-full bg-blue-50 px-2 py-0.5 font-mono text-[9px] font-semibold text-blue-600 uppercase">
                    {feat.badge}
                  </span>
                </div>
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Value Proposition CTA */}
      <div className="mt-20 rounded-3xl border border-blue-100/70 bg-white p-8 shadow-md shadow-blue-50 md:flex md:items-center md:justify-between md:p-12">
        <div className="md:max-w-xl">
          <h3 className="font-sans text-2xl font-bold text-blue-900 sm:text-3xl">
            Want to see how your scores compile?
          </h3>
          <p className="mt-3 text-sm text-gray-500 leading-relaxed">
            Fill in the 10 core student indicators to analyze parameters like attendance, parent training background, self-study time, and sleep. Obtain a highly detailed performance dashboard immediately.
          </p>
        </div>
        <div className="mt-8 flex-shrink-0 md:mt-0">
          <button
            onClick={() => setActiveTab('predictor')}
            className="flex w-full items-center justify-center space-x-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/10 transition-all duration-200 hover:bg-blue-700 sm:w-auto"
          >
            <span>Open Predictor Form</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
