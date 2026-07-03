/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, Cpu, Sparkles, TrendingUp, Info, GraduationCap, Code } from 'lucide-react';

export default function AboutSection() {
  const techStack = [
    { name: 'TypeScript & React', category: 'Frontend framework', desc: 'Type-safe state control, seamless view routing, interactive charts with Recharts, and silky smooth transitions.' },
    { name: 'Express & Node.js', category: 'Backend logic', desc: 'A lightning fast backplane hosting predicting matrices, dashboard caches, and lazy integrations.' },
    { name: 'Gemini 3.5 Flash SDK', category: 'Generative AI Advisor', desc: 'Communicates with server-side AI endpoints to compile custom, encouraging, contextual student feedback based on metrics.' },
    { name: 'Scikit-learn (Python)', category: 'ML Training Stack', desc: 'Standardizes indicators with StandardScaler and fits 100 Random Forest estimators (documented in train_model.py).' },
    { name: 'Tailwind CSS v4', category: 'Modern styling', desc: 'Glassmorphism layers, eye-pleasing Sapphire color spectrums, and fully responsive grid controls.' }
  ];

  const benefits = [
    { title: 'Early Risk Alerting', desc: 'Highlights drop risks weeks in advance by checking attendance levels and previous grade scores.' },
    { title: 'Actionable Recovery', desc: 'Provides immediate study plans, target metrics adjustments, and sleep/study hours recommendations.' },
    { title: 'Continuous Tracking', desc: 'Encourages iterative tweaks—adjust parameters (e.g. increase study time) to observe immediate score jumps!' }
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Overview Block */}
      <div className="text-center mb-12">
        <h2 className="font-sans text-3xl font-extrabold tracking-tight text-blue-900">
          About the Project
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Understand the background, mathematical model pipelines, and technologies driving EduPredict.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-12 mb-12 items-start">
        {/* Objectives */}
        <div className="rounded-2xl border border-blue-50 bg-white p-6 shadow-xs md:col-span-7">
          <h3 className="font-sans text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-blue-600" />
            <span>Mission & Objectives</span>
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed font-sans mb-4">
            Educational data mining and predictive learning analytics provide key mechanisms to evaluate academic risks before they occur. EduPredict is engineered to provide a robust, easy-to-use simulator demonstrating how multiple cognitive and non-cognitive features shape student outcomes.
          </p>
          <p className="text-xs text-gray-500 leading-relaxed font-sans">
            By analyzing structured study times, classroom presence thresholds, past exam baselines, and sleep routines, our predictive models establish accurate grades, paired with instant AI mentorship tips to prompt structured recovery.
          </p>
        </div>

        {/* Core ML Model explanation */}
        <div className="rounded-2xl border border-blue-50 bg-white p-6 shadow-xs md:col-span-5">
          <h3 className="font-sans text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
            <Cpu className="h-5 w-5 text-blue-600" />
            <span>Random Forest Architecture</span>
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed font-sans mb-3">
            Our underlying machine learning model trains on a simulated pool of 10,000 student behavioral records. Feature scaling standardizes numerical inputs (study hours, grades, sleep) to 0-mean and unit-variance.
          </p>
          <div className="rounded-xl bg-blue-50/50 p-3.5 border border-blue-100/50">
            <span className="font-mono text-[10px] text-blue-700 font-bold block mb-1 uppercase">Estimators Layer</span>
            <p className="text-[11px] text-blue-800 leading-normal font-sans">
              Employs an ensemble of decision trees. Individual tree biases cancel out, outputting an aggregate regression score with R² benchmark accuracy exceeding 92%.
            </p>
          </div>
        </div>
      </div>

      {/* Technologies List */}
      <div className="mb-12">
        <h3 className="font-sans text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
          <Code className="h-5 w-5 text-blue-600" />
          <span>Full-Stack Technologies Used</span>
        </h3>

        <div className="space-y-4">
          {techStack.map((tech) => (
            <div key={tech.name} className="rounded-xl border border-blue-50 bg-white p-5 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-all duration-300 hover:shadow-md hover:border-blue-100">
              <div className="sm:max-w-md">
                <h4 className="font-sans text-sm font-bold text-blue-900">{tech.name}</h4>
                <p className="text-xs text-gray-400 mt-0.5 font-sans font-medium">{tech.category}</p>
                <p className="text-xs text-gray-500 leading-relaxed mt-2 font-sans">{tech.desc}</p>
              </div>
              <div className="self-start sm:self-center">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold text-blue-600 uppercase font-mono tracking-wide">
                  Enabled
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Block */}
      <div className="rounded-2xl border border-blue-100 bg-linear-to-b from-blue-600 to-blue-500 p-8 text-white shadow-xl shadow-blue-200/40">
        <h3 className="font-sans text-xl font-bold mb-6 flex items-center gap-2">
          <Sparkles className="h-5.5 w-5.5 text-yellow-300 animate-pulse" />
          <span>System Advantages</span>
        </h3>
        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-xl bg-white/10 p-5 backdrop-blur-xs border border-white/10">
              <h4 className="font-sans text-sm font-bold text-yellow-300 mb-2">{b.title}</h4>
              <p className="text-xs text-blue-100 leading-relaxed font-sans">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
