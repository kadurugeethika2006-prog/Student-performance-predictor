/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Award, TrendingUp, Clock, BookOpen, 
  Wifi, Tv, BedDouble, Users, AlertCircle, Loader2, 
  CheckCircle2, RefreshCw, FileText 
} from 'lucide-react';
import { PredictionInput, PredictionResult } from '../types';

interface PredictorFormProps {
  onPredictionComplete: (result: PredictionResult) => void;
  initialValues?: PredictionInput | null;
}

const DEFAULT_INPUTS: PredictionInput = {
  gender: 'Female',
  age: 18,
  studyHours: 4.5,
  attendance: 88,
  previousScore: 75,
  assignmentCompletion: 85,
  internetAccess: true,
  extracurricular: false,
  sleepHours: 7.5,
  parentEducation: "Bachelor's"
};

export default function PredictorForm({ onPredictionComplete, initialValues }: PredictorFormProps) {
  const [inputs, setInputs] = useState<PredictionInput>(initialValues || DEFAULT_INPUTS);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);

  // Apply imported initial metrics if provided
  React.useEffect(() => {
    if (initialValues) {
      setInputs(initialValues);
      setPredictionResult(null); // Reset screen for editing
    }
  }, [initialValues]);

  const validate = (): boolean => {
    const tempErrors: { [key: string]: string } = {};

    if (!inputs.gender) tempErrors.gender = 'Gender is required.';
    
    if (inputs.age === undefined || inputs.age === null) {
      tempErrors.age = 'Age is required.';
    } else if (inputs.age < 15 || inputs.age > 25) {
      tempErrors.age = 'Age must be between 15 and 25.';
    }

    if (inputs.studyHours === undefined || inputs.studyHours === null) {
      tempErrors.studyHours = 'Study hours is required.';
    } else if (inputs.studyHours < 0 || inputs.studyHours > 16) {
      tempErrors.studyHours = 'Study hours must be between 0 and 16 hours.';
    }

    if (inputs.attendance === undefined || inputs.attendance === null) {
      tempErrors.attendance = 'Attendance percentage is required.';
    } else if (inputs.attendance < 0 || inputs.attendance > 100) {
      tempErrors.attendance = 'Attendance must be between 0% and 100%.';
    }

    if (inputs.previousScore === undefined || inputs.previousScore === null) {
      tempErrors.previousScore = 'Previous exam score is required.';
    } else if (inputs.previousScore < 0 || inputs.previousScore > 100) {
      tempErrors.previousScore = 'Previous score must be between 0 and 100.';
    }

    if (inputs.assignmentCompletion === undefined || inputs.assignmentCompletion === null) {
      tempErrors.assignmentCompletion = 'Assignment completion percentage is required.';
    } else if (inputs.assignmentCompletion < 0 || inputs.assignmentCompletion > 100) {
      tempErrors.assignmentCompletion = 'Assignment completion must be between 0% and 100%.';
    }

    if (inputs.sleepHours === undefined || inputs.sleepHours === null) {
      tempErrors.sleepHours = 'Sleep hours is required.';
    } else if (inputs.sleepHours < 3 || inputs.sleepHours > 16) {
      tempErrors.sleepHours = 'Sleep hours must be between 3 and 16 hours.';
    }

    if (!inputs.parentEducation) tempErrors.parentEducation = 'Parent education is required.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (field: keyof PredictionInput, value: any) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error for field
    if (errors[field]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setLoadingStep(0);

    // Stagger loading messages for an authentic ML visual feel
    const loadingTexts = [
      'Normalizing student metrics against standard scaler...',
      'Mapping parameters across 100 forest decision trees...',
      'Synthesizing feature importances and residual weights...',
      'Consulting Gemini AI mentor to generate encouraging study actions...'
    ];

    const intervals: NodeJS.Timeout[] = [];
    loadingTexts.forEach((_, idx) => {
      const timeout = setTimeout(() => {
        setLoadingStep(idx);
      }, idx * 1000);
      intervals.push(timeout);
    });

    try {
      // Make prediction API call
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inputs)
      });

      if (!response.ok) {
        throw new Error('Prediction request failed.');
      }

      const data: PredictionResult = await response.json();
      
      // Keep loading visible at least 3.5 seconds to read steps
      await new Promise(resolve => setTimeout(resolve, 3600));

      setPredictionResult(data);
      onPredictionComplete(data);
    } catch (err) {
      console.error(err);
      alert('An error occurred during prediction calculation.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setInputs(DEFAULT_INPUTS);
    setPredictionResult(null);
    setErrors({});
  };

  // Theme helper for results banner
  const getLevelStyles = (level: string) => {
    switch (level) {
      case 'Excellent':
        return {
          bg: 'bg-emerald-50 border-emerald-100 text-emerald-800',
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          gauge: 'text-emerald-500',
          track: 'bg-emerald-100',
          desc: 'Exceptional consistency! Keep refining your advanced concepts.'
        };
      case 'Good':
        return {
          bg: 'bg-blue-50 border-blue-100 text-blue-800',
          badge: 'bg-blue-100 text-blue-800 border-blue-200',
          gauge: 'text-blue-500',
          track: 'bg-blue-100',
          desc: 'Solid outcomes. Small structural adjustments will push you to Excellence.'
        };
      case 'Average':
        return {
          bg: 'bg-amber-50 border-amber-100 text-amber-800',
          badge: 'bg-amber-100 text-amber-800 border-amber-200',
          gauge: 'text-amber-500',
          track: 'bg-amber-100',
          desc: 'Stable performance. Increasing attendance and study hours is highly recommended.'
        };
      default:
        return {
          bg: 'bg-rose-50 border-rose-100 text-rose-800',
          badge: 'bg-rose-100 text-rose-800 border-rose-200',
          gauge: 'text-rose-500',
          track: 'bg-rose-100',
          desc: 'Urgent: Core risk indicators detected. Follow advice below to reverse trends.'
        };
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Animation wrapper for loading screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-blue-900/90 p-4 text-white backdrop-blur-md"
          >
            <Loader2 className="h-16 w-16 animate-spin text-yellow-300" />
            <h3 className="mt-6 font-sans text-xl font-bold tracking-tight">Calculating Performance Benchmarks</h3>
            <div className="mt-3 h-1.5 w-64 overflow-hidden rounded-full bg-blue-800">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 3.5 }}
                className="h-full bg-gradient-to-r from-blue-400 to-yellow-300"
              />
            </div>
            <p className="mt-4 font-mono text-xs text-blue-200 max-w-sm text-center">
              {loadingStep === 0 && 'Normalizing student metrics against standard scaler...'}
              {loadingStep === 1 && 'Mapping parameters across 100 forest decision trees...'}
              {loadingStep === 2 && 'Synthesizing feature importances and residual weights...'}
              {loadingStep === 3 && 'Consulting Gemini AI mentor to generate encouraging study actions...'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center mb-8">
        <h2 className="font-sans text-3xl font-extrabold tracking-tight text-blue-900">
          Predictive Evaluation Engine
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Input student behavioral indicators below to evaluate risk tiers and predict final scores.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* FORM CONTAINER */}
        <div className={`lg:col-span-${predictionResult ? '6' : '12'} transition-all duration-300`}>
          <div className="rounded-2xl border border-blue-50 bg-white p-6 shadow-sm shadow-blue-100/30">
            <h3 className="font-sans text-lg font-bold text-blue-900 mb-6 flex items-center gap-2">
              <Award className="h-5 w-5 text-blue-600" />
              <span>Student Academic Profile</span>
            </h3>

            <form onSubmit={handlePredict} className="space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* 1. Gender */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Gender</label>
                  <select
                    value={inputs.gender}
                    onChange={e => handleInputChange('gender', e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.gender && <p className="mt-1 text-xs text-rose-500">{errors.gender}</p>}
                </div>

                {/* 2. Age */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Age (15-25)</label>
                  <input
                    type="number"
                    min="15"
                    max="25"
                    value={inputs.age}
                    onChange={e => handleInputChange('age', parseInt(e.target.value) || 0)}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {errors.age && <p className="mt-1 text-xs text-rose-500">{errors.age}</p>}
                </div>

                {/* 3. Study Hours Per Day */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Study Hours Per Day (0-16)</label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="0"
                      max="12"
                      step="0.5"
                      value={inputs.studyHours}
                      onChange={e => handleInputChange('studyHours', parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <span className="font-mono text-sm font-bold text-blue-700 w-12 text-right">
                      {inputs.studyHours}h
                    </span>
                  </div>
                  {errors.studyHours && <p className="mt-1 text-xs text-rose-500">{errors.studyHours}</p>}
                </div>

                {/* 4. Attendance Percentage */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Attendance Percentage (0-100)</label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={inputs.attendance}
                      onChange={e => handleInputChange('attendance', parseInt(e.target.value) || 0)}
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <span className="font-mono text-sm font-bold text-blue-700 w-12 text-right">
                      {inputs.attendance}%
                    </span>
                  </div>
                  {errors.attendance && <p className="mt-1 text-xs text-rose-500">{errors.attendance}</p>}
                </div>

                {/* 5. Previous Exam Score */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Previous Exam Score (0-100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={inputs.previousScore}
                    onChange={e => handleInputChange('previousScore', parseInt(e.target.value) || 0)}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {errors.previousScore && <p className="mt-1 text-xs text-rose-500">{errors.previousScore}</p>}
                </div>

                {/* 6. Assignment Completion (%) */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Assignment Completion % (0-100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={inputs.assignmentCompletion}
                    onChange={e => handleInputChange('assignmentCompletion', parseInt(e.target.value) || 0)}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {errors.assignmentCompletion && <p className="mt-1 text-xs text-rose-500">{errors.assignmentCompletion}</p>}
                </div>

                {/* 7. Sleep Hours */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Sleep Hours (3-16)</label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="3"
                      max="12"
                      step="0.5"
                      value={inputs.sleepHours}
                      onChange={e => handleInputChange('sleepHours', parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <span className="font-mono text-sm font-bold text-blue-700 w-12 text-right">
                      {inputs.sleepHours}h
                    </span>
                  </div>
                  {errors.sleepHours && <p className="mt-1 text-xs text-rose-500">{errors.sleepHours}</p>}
                </div>

                {/* 8. Parent Education Level */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Parent Education Level</label>
                  <select
                    value={inputs.parentEducation}
                    onChange={e => handleInputChange('parentEducation', e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="None">None</option>
                    <option value="High School">High School</option>
                    <option value="Associate Degree">Associate Degree</option>
                    <option value="Bachelor's">Bachelor's Degree</option>
                    <option value="Master's">Master's Degree</option>
                    <option value="Doctorate">Doctorate Degree</option>
                  </select>
                  {errors.parentEducation && <p className="mt-1 text-xs text-rose-500">{errors.parentEducation}</p>}
                </div>
              </div>

              {/* Switches / Checkboxes */}
              <div className="grid gap-6 sm:grid-cols-2 pt-2 border-t border-gray-100">
                {/* 9. Internet Access */}
                <div className="flex items-center justify-between rounded-xl border border-gray-100 p-3.5 bg-gray-50/50">
                  <div className="flex items-center space-x-3">
                    <Wifi className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm font-bold text-gray-700">Internet Access</p>
                      <p className="text-[10px] text-gray-400">Stable connection at home</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleInputChange('internetAccess', !inputs.internetAccess)}
                    className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                      inputs.internetAccess ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                        inputs.internetAccess ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* 10. Extracurricular Activities */}
                <div className="flex items-center justify-between rounded-xl border border-gray-100 p-3.5 bg-gray-50/50">
                  <div className="flex items-center space-x-3">
                    <Tv className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm font-bold text-gray-700">Extracurriculars</p>
                      <p className="text-[10px] text-gray-400">Sports, music, clubs, etc.</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleInputChange('extracurricular', !inputs.extracurricular)}
                    className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                      inputs.extracurricular ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                        inputs.extracurricular ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Submit / Reset buttons */}
              <div className="flex space-x-3 pt-4 border-t border-gray-100">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-blue-500/10 transition-colors hover:bg-blue-700 flex items-center justify-center space-x-2"
                >
                  <Sparkles className="h-4.5 w-4.5 text-yellow-300 animate-pulse" />
                  <span>Estimate Performance Level</span>
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* RESULTS PANEL CONTAINER */}
        {predictionResult && (
          <div className="lg:col-span-6">
            <motion.div 
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-2xl border border-blue-100 bg-white p-6 shadow-md shadow-blue-50"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-sans text-lg font-bold text-blue-900 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  <span>Calculated Predictions</span>
                </h3>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold border ${getLevelStyles(predictionResult.predictedLevel).badge}`}>
                  {predictionResult.predictedLevel}
                </span>
              </div>

              {/* Progress Gauge Display */}
              <div className="flex flex-col items-center justify-center py-6 border-b border-gray-100">
                <div className="relative flex items-center justify-center h-44 w-44">
                  {/* Gauge Ring */}
                  <svg className="absolute transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="#f1f5f9"
                      strokeWidth="8"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke={predictionResult.predictedLevel === 'Excellent' ? '#10b981' : predictionResult.predictedLevel === 'Good' ? '#3b82f6' : predictionResult.predictedLevel === 'Average' ? '#f59e0b' : '#f43f5e'}
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray="251.2"
                      initial={{ strokeDashoffset: 251.2 }}
                      animate={{ strokeDashoffset: 251.2 - (251.2 * predictionResult.predictedScore) / 100 }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                    />
                  </svg>
                  {/* Inner text */}
                  <div className="text-center z-10">
                    <span className="font-sans text-4xl font-extrabold text-gray-900 tracking-tight">
                      {predictionResult.predictedScore}%
                    </span>
                    <p className="text-[10px] font-mono font-medium tracking-wider text-gray-400 uppercase mt-0.5">
                      Predicted GPA
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-xs text-center text-gray-500 italic max-w-xs leading-relaxed">
                  "{getLevelStyles(predictionResult.predictedLevel).desc}"
                </p>
              </div>

              {/* Recommendation Title */}
              <div className="mt-6">
                <div className="flex items-center space-x-1.5 text-blue-900 font-sans font-bold text-sm mb-4">
                  <Sparkles className="h-4.5 w-4.5 text-blue-600" />
                  <span>AI Academic Recovery Guidelines</span>
                </div>

                <div className="space-y-3.5">
                  {predictionResult.suggestions.map((sug, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 rounded-xl border border-blue-50 bg-blue-50/20 p-3.5 transition-all duration-200 hover:border-blue-100">
                      <CheckCircle2 className="h-4.5 w-4.5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-xs text-gray-600 leading-relaxed font-sans">{sug}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extra action buttons */}
              <div className="mt-8 flex gap-3 pt-6 border-t border-gray-100">
                <button
                  onClick={() => window.print()}
                  className="flex-1 flex items-center justify-center space-x-1.5 rounded-xl border border-gray-200 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  <span>Export PDF/Print</span>
                </button>
                <button
                  onClick={() => setPredictionResult(null)}
                  className="flex-1 flex items-center justify-center space-x-1.5 rounded-xl bg-blue-50 py-2.5 text-xs font-bold text-blue-600 hover:bg-blue-100 transition-colors"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>New Assessment</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
