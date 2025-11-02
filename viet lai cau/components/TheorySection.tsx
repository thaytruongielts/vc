
import React from 'react';
import { grammarRules } from '../constants';
import { RocketLaunchIcon } from './IconComponents';

interface TheorySectionProps {
  onStartPractice: () => void;
}

const TheorySection: React.FC<TheorySectionProps> = ({ onStartPractice }) => {
  return (
    <div className="animate-fade-in">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg mb-8">
        <h2 className="text-2xl font-bold mb-2 text-sky-600 dark:text-sky-400">Sentence Rewriting Structures</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Review these common structures to improve your skills. Rewriting a sentence means expressing the same idea using different words or structures without changing the original meaning.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {grammarRules.map((rule, index) => (
          <div key={index} className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-lg font-semibold text-sky-600 dark:text-sky-400 mb-2">{rule.title}</h3>
            <p className="font-mono text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 p-3 rounded-md mb-3">
              {rule.structure}
            </p>
            <div className="text-sm text-slate-500 dark:text-slate-400 border-l-4 border-sky-500 pl-3">
              <p className="font-semibold">Example:</p>
              <p>{rule.example}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 text-center">
        <button
          onClick={onStartPractice}
          className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:shadow-sky-500/50 transform hover:-translate-y-1 transition-all duration-300 inline-flex items-center"
        >
          <RocketLaunchIcon className="h-6 w-6 mr-2" />
          Start Practice
        </button>
      </div>
    </div>
  );
};

export default TheorySection;
