/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PredictionInput {
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  studyHours: number;
  attendance: number;
  previousScore: number;
  assignmentCompletion: number;
  internetAccess: boolean;
  extracurricular: boolean;
  sleepHours: number;
  parentEducation: 'High School' | 'Associate Degree' | 'Bachelor\'s' | 'Master\'s' | 'Doctorate' | 'None';
}

export interface PredictionResult {
  id: string;
  input: PredictionInput;
  predictedScore: number;
  predictedLevel: 'Excellent' | 'Good' | 'Average' | 'Needs Improvement';
  suggestions: string[];
  createdAt: string;
}

export interface DashboardStats {
  totalPredictions: number;
  averageScore: number;
  performanceDistribution: {
    name: string;
    value: number;
    color: string;
  }[];
  scoreDistribution: {
    range: string;
    count: number;
  }[];
  recentPredictions: PredictionResult[];
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  timestamp: string;
}
