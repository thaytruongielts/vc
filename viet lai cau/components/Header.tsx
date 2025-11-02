
import React from 'react';
import { BookOpenIcon } from './IconComponents';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-center">
        <BookOpenIcon className="h-8 w-8 text-sky-500 mr-3" />
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white tracking-tight">
          English Sentence Rewriting <span className="text-sky-500">Grade 11</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
