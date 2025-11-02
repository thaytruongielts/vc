
import React from 'react';
import { exercises } from '../constants';
import type { UserAnswers } from '../types';
import { PaperAirplaneIcon } from './IconComponents';

interface ExerciseSectionProps {
  userAnswers: UserAnswers;
  setUserAnswers: React.Dispatch<React.SetStateAction<UserAnswers>>;
  onSubmit: () => void;
}

const ExerciseSection: React.FC<ExerciseSectionProps> = ({ userAnswers, setUserAnswers, onSubmit }) => {
  const handleAnswerChange = (id: number, value: string) => {
    setUserAnswers((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="animate-fade-in">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg mb-8">
        <h2 className="text-2xl font-bold mb-2 text-sky-600 dark:text-sky-400">Practice Exercises</h2>
        <p className="text-slate-600 dark:text-slate-400">
          Rewrite the following sentences based on the prompts. Good luck!
        </p>
      </div>
      <div className="space-y-6">
        {exercises.map((exercise, index) => (
          <div key={exercise.id} className="bg-white dark:bg-slate-800 p-5 rounded-lg shadow-md">
            <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2">
              <span className="text-sky-500 font-bold mr-2">{index + 1}.</span>
              {exercise.originalSentence}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 ml-6 mb-3">
              <span className="font-semibold">Prompt:</span> {exercise.prompt}
            </p>
            <div className="ml-6">
              <input
                type="text"
                value={userAnswers[exercise.id] || ''}
                onChange={(e) => handleAnswerChange(exercise.id, e.target.value)}
                placeholder="Your rewritten sentence..."
                className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="sticky bottom-0 py-4 bg-slate-100/80 dark:bg-slate-900/80 backdrop-blur-sm mt-8 flex justify-center">
        <button
          onClick={onSubmit}
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-10 rounded-full text-lg shadow-lg hover:shadow-emerald-500/50 transform hover:-translate-y-1 transition-all duration-300 inline-flex items-center"
        >
          <PaperAirplaneIcon className="h-6 w-6 mr-2" />
          Submit & See Score
        </button>
      </div>
    </div>
  );
};

export default ExerciseSection;
