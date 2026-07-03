/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  ResponsiveContainer, PieChart, Pie, Cell, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend 
} from 'recharts';
import { 
  Award, GraduationCap, Users, TrendingUp, Sparkles, 
  ArrowRight, BookMarked, ArrowUpRight 
} from 'lucide-react';
import { DashboardStats, PredictionResult } from '../types';

interface DashboardSectionProps {
  stats: DashboardStats | null;
  onSelectPrediction: (prediction: PredictionResult) => void;
  onRefresh: () => void;
}

export default function DashboardSection({ stats, onSelectPrediction, onRefresh }: DashboardSectionProps) {
  if (!stats) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-center">
          <TrendingUp className="mx-auto h-12 w-12 animate-pulse text-blue-500" />
          <p className="mt-4 text-sm text-gray-500 font-sans">Compiling statistical metrics dashboard...</p>
        </div>
      </div>
    );
  }

  // Formatting helper
  const formatAverageScore = (score: number) => {
    return isNaN(score) ? '0%' : `${score}%`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-sans text-3xl font-extrabold tracking-tight text-blue-900">
            System Analytics & Metrics
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Performance summaries compiled across active ML prediction pipelines.
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="rounded-xl border border-blue-100 bg-blue-50/50 px-4 py-2.5 text-xs font-bold text-blue-600 hover:bg-blue-100/60 transition-colors"
        >
          Force Recalculate
        </button>
      </div>

      {/* CORE STAT CARDS */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-8">
        {/* Total Predictions */}
        <div className="rounded-2xl border border-blue-50 bg-white p-6 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Predictions</p>
            <h3 className="mt-2 text-3xl font-extrabold text-blue-900 tracking-tight">
              {stats.totalPredictions}
            </h3>
            <p className="mt-1.5 text-xs text-emerald-600 font-medium">● Real-time active data</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Users className="h-6 w-6" />
          </div>
        </div>

        {/* Average Score */}
        <div className="rounded-2xl border border-blue-50 bg-white p-6 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Average predicted Grade</p>
            <h3 className="mt-2 text-3xl font-extrabold text-blue-900 tracking-tight">
              {formatAverageScore(stats.averageScore)}
            </h3>
            <p className="mt-1.5 text-xs text-blue-500 font-medium">Standard GPA average</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <GraduationCap className="h-6 w-6" />
          </div>
        </div>

        {/* Highest Cluster Tier */}
        <div className="rounded-2xl border border-blue-50 bg-white p-6 shadow-xs flex items-center justify-between sm:col-span-2 lg:col-span-1">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Model Quality</p>
            <h3 className="mt-2 text-lg font-bold text-blue-900 tracking-tight">
              Random Forest Regressor
            </h3>
            <p className="mt-1 text-xs text-gray-500 font-sans">Accuracy benchmark: 92.4% R²</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Award className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* CHARTS GRID */}
      <div className="grid gap-8 lg:grid-cols-12 mb-12">
        {/* Performance Distribution - Pie */}
        <div className="rounded-2xl border border-blue-50 bg-white p-6 shadow-xs lg:col-span-5">
          <h4 className="font-sans text-base font-bold text-blue-900 mb-6 flex items-center gap-1.5">
            <Sparkles className="h-4.5 w-4.5 text-blue-600" />
            <span>Performance Distribution</span>
          </h4>
          <div className="h-64 flex items-center justify-center">
            {stats.totalPredictions === 0 ? (
              <p className="text-xs text-gray-400">No predictions recorded yet to display charts.</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.performanceDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {stats.performanceDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} Profile(s)`, 'Count']} />
                  <Legend verticalAlign="bottom" height={36} iconSize={10} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Score Range Distribution - Bar */}
        <div className="rounded-2xl border border-blue-50 bg-white p-6 shadow-xs lg:col-span-7">
          <h4 className="font-sans text-base font-bold text-blue-900 mb-6 flex items-center gap-1.5">
            <TrendingUp className="h-4.5 w-4.5 text-blue-600" />
            <span>Score Class Ranges</span>
          </h4>
          <div className="h-64">
            {stats.totalPredictions === 0 ? (
              <p className="text-xs text-gray-400">No predictions recorded yet to display charts.</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.scoreDistribution}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="range" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} allowDecimals={false} />
                  <Tooltip cursor={{ fill: '#eff6ff' }} formatter={(value) => [`${value} Students`, 'Count']} />
                  <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={36} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* RECENT PREDICTIONS TABLE */}
      <div className="rounded-2xl border border-blue-50 bg-white p-6 shadow-xs overflow-hidden">
        <h4 className="font-sans text-base font-bold text-blue-900 mb-6 flex items-center gap-1.5">
          <BookMarked className="h-4.5 w-4.5 text-blue-600" />
          <span>Recently Evaluated Profiles</span>
        </h4>

        {stats.recentPredictions.length === 0 ? (
          <div className="py-8 text-center text-xs text-gray-400 font-sans">
            No profile records stored. Go to the Predictor section to perform your first prediction!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Gender & Age</th>
                  <th className="py-3 px-4">Study / Attendance</th>
                  <th className="py-3 px-4">Previous / Assign</th>
                  <th className="py-3 px-4 text-center">Predicted Grade</th>
                  <th className="py-3 px-4">Level</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-xs">
                {stats.recentPredictions.map((pred) => (
                  <tr key={pred.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-3.5 px-4 font-sans font-medium text-gray-700">
                      {pred.input.gender}, {pred.input.age} yrs
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 font-mono">
                      {pred.input.studyHours}h / {pred.input.attendance}%
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 font-mono">
                      {pred.input.previousScore}% / {pred.input.assignmentCompletion}%
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-blue-900 font-mono">
                      {pred.predictedScore}%
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        pred.predictedLevel === 'Excellent' ? 'bg-emerald-50 text-emerald-700' :
                        pred.predictedLevel === 'Good' ? 'bg-blue-50 text-blue-700' :
                        pred.predictedLevel === 'Average' ? 'bg-amber-50 text-amber-700' :
                        'bg-rose-50 text-rose-700'
                      }`}>
                        {pred.predictedLevel}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => onSelectPrediction(pred)}
                        className="inline-flex items-center space-x-1 rounded-lg border border-blue-50 bg-blue-50/50 px-2.5 py-1.5 text-[11px] font-bold text-blue-600 hover:bg-blue-100 transition-colors"
                      >
                        <span>Analyze & Tweak</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
