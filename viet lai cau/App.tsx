
import React, { useState, useCallback } from 'react';
import { exercises } from './constants';
import type { UserAnswers } from './types';
import Header from './components/Header';
import TheorySection from './components/TheorySection';
import ExerciseSection from './components/ExerciseSection';
import ResultsSection from './components/ResultsSection';

type View = 'theory' | 'exercise' | 'results';

const App: React.FC = () => {
  const [view, setView] = useState<View>('theory');
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [score, setScore] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);

  const normalizeAnswer = (str: string): string => {
    return str.trim().toLowerCase().replace(/[.,?!]$/, '');
  };

  const checkAnswers = useCallback(() => {
    let correct = 0;
    exercises.forEach((exercise) => {
      const userAnswer = userAnswers[exercise.id] || '';
      const isCorrect = exercise.correctAnswers.some(
        (correctAnswer) => normalizeAnswer(correctAnswer) === normalizeAnswer(userAnswer)
      );
      if (isCorrect) {
        correct++;
      }
    });
    setCorrectCount(correct);
    setScore((10 * correct) / exercises.length);
    setView('results');
  }, [userAnswers]);

  const handleStartPractice = () => {
    setView('exercise');
  };
  
  const handleRestart = () => {
    setUserAnswers({});
    setScore(0);
    setCorrectCount(0);
    setView('exercise');
  };

  const handleShowTheory = () => {
    setView('theory');
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        {view === 'theory' && <TheorySection onStartPractice={handleStartPractice} />}
        {view === 'exercise' && (
          <ExerciseSection
            userAnswers={userAnswers}
            setUserAnswers={setUserAnswers}
            onSubmit={checkAnswers}
          />
        )}
        {view === 'results' && (
          <ResultsSection
            score={score}
            correctCount={correctCount}
            totalQuestions={exercises.length}
            userAnswers={userAnswers}
            onRestart={handleRestart}
            onShowTheory={handleShowTheory}
          />
        )}
      </main>
      <footer className="text-center p-4 text-slate-500 text-sm">
        <p>Created to help Grade 11 students master English sentence rewriting.</p>
      </footer>
    </div>
  );
};

export default App;
