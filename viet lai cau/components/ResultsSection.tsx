
import React from 'react';
import { exercises } from '../constants';
import type { UserAnswers } from '../types';
import { ArrowPathIcon, BookOpenIcon, CheckCircleIcon, XCircleIcon } from './IconComponents';

interface ResultsSectionProps {
  score: number;
  correctCount: number;
  totalQuestions: number;
  userAnswers: UserAnswers;
  onRestart: () => void;
  onShowTheory: () => void;
}

const ResultsSection: React.FC<ResultsSectionProps> = ({
  score,
  correctCount,
  totalQuestions,
  userAnswers,
  onRestart,
  onShowTheory,
}) => {
  const normalizeAnswer = (str: string): string => {
    return str.trim().toLowerCase().replace(/[.,?!]$/, '');
  };

  const getScoreColor = () => {
    if (score >= 8) return 'text-emerald-500';
    if (score >= 5) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="animate-fade-in">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-xl text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Your Results</h2>
        <div className={`text-7xl font-bold ${getScoreColor()} mb-2`}>
          {score.toFixed(1)} / 10
        </div>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          You answered <span className="font-bold text-sky-500">{correctCount}</span> out of{' '}
          <span className="font-bold text-sky-500">{totalQuestions}</span> questions correctly.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={onRestart}
            className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-6 rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center"
          >
            <ArrowPathIcon className="h-5 w-5 mr-2" />
            Try Again
          </button>
          <button
            onClick={onShowTheory}
            className="bg-slate-500 hover:bg-slate-600 text-white font-bold py-2 px-6 rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center"
          >
             <BookOpenIcon className="h-5 w-5 mr-2" />
            Review Theory
          </button>
        </div>
      </div>

      <h3 className="text-2xl font-bold mb-4 text-center">Answer Review</h3>
      <div className="space-y-4">
        {exercises.map((exercise, index) => {
          const userAnswer = userAnswers[exercise.id] || '';
          const isCorrect = exercise.correctAnswers.some(
            (correctAnswer) => normalizeAnswer(correctAnswer) === normalizeAnswer(userAnswer)
          );
          return (
            <div key={exercise.id} className="bg-white dark:bg-slate-800 p-5 rounded-lg shadow-md">
                <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    <span className="text-sky-500 font-bold mr-2">{index + 1}.</span>
                    {exercise.originalSentence}
                </p>
                <div className={`flex items-start p-3 rounded-md ${isCorrect ? 'bg-emerald-50 dark:bg-emerald-900/50' : 'bg-red-50 dark:bg-red-900/50'}`}>
                    {isCorrect ? <CheckCircleIcon className="h-5 w-5 text-emerald-500 mr-2 flex-shrink-0 mt-0.5" /> : <XCircleIcon className="h-5 w-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />}
                    <div className="w-full">
                        <p className={`text-sm font-semibold ${isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>Your Answer:</p>
                        <p className={`text-sm ${userAnswer ? (isCorrect ? 'text-emerald-900 dark:text-emerald-200' : 'text-red-900 dark:text-red-200') : 'text-slate-500 italic'}`}>
                            {userAnswer || 'No answer provided'}
                        </p>
                    </div>
                </div>
                {!isCorrect && (
                    <div className="mt-2 p-3 rounded-md bg-slate-100 dark:bg-slate-700">
                        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">Correct Answer(s):</p>
                        <p className="text-sm text-slate-800 dark:text-slate-200">{exercise.correctAnswers.join(' / ')}</p>
                    </div>
                )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ResultsSection;
