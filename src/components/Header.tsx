'use client';

import GoogleAuth from './GoogleAuth';

export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🧠</span>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            ADHD Body Doubling Buddy
          </h1>
        </div>
        <GoogleAuth />
      </div>
    </header>
  );
}
