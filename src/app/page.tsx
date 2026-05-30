'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { tests } from '@/data/tests';

export interface TestAttempt {
  date: string;
  score: number;
  total: number;
}

export default function Home() {
  const [history, setHistory] = useState<Record<string, TestAttempt[]>>({});

  useEffect(() => {
    fetch('/api/history')
      .then((res) => res.json())
      .then((data) => {
        setHistory(data);
      })
      .catch((err) => console.error('Failed to load history', err));
  }, []);

  return (
    <main className="min-h-screen p-6 sm:p-12 max-w-5xl mx-auto font-sans text-gray-100">
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-600/10 to-transparent -z-10 pointer-events-none" />
      
      <header className="mb-16 mt-8 text-center space-y-4">
        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-semibold tracking-wide uppercase mb-2">
          Assessment Portal
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 drop-shadow-sm">
          Master Your Knowledge
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-4">
          Select a unit below to start tracking your progress. Featuring both Multiple Choice and Multiple Select Questions compiled from PDFs.
        </p>
      </header>
      
      <div className="grid gap-6 md:grid-cols-2">
        {tests.map((test) => {
          const attempts = history[test.id] || [];
          const bestScore = attempts.length > 0 ? Math.max(...attempts.map(a => a.score)) : 0;
          const isPerfect = bestScore === test.questions.length && attempts.length > 0;

          return (
            <div key={test.id} className="group relative flex flex-col justify-between rounded-3xl p-8 bg-[#111113] border border-white/10 shadow-xl transition-all duration-300 hover:border-blue-500/40 hover:shadow-blue-500/10 hover:-translate-y-1">
              {isPerfect && (
                <div className="absolute top-0 right-0 -mt-3 -mr-3 bg-green-500/20 border border-green-500/50 text-green-300 text-xs font-bold px-3 py-1 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                  Completed
                </div>
              )}
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-100 group-hover:text-blue-300 transition-colors">{test.title}</h2>
                    <p className="text-gray-500 mt-2 text-sm font-medium tracking-wide uppercase">{test.questions.length} Questions</p>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-sm font-semibold mb-4 tracking-wider text-gray-400 uppercase">Recent Progress</h3>
                  {attempts.length > 0 ? (
                    <ul className="space-y-3">
                      {attempts.slice(-3).map((attempt, index) => (
                        <li key={index} className="flex justify-between items-center text-sm p-3.5 rounded-xl bg-white/5 border border-white/5">
                          <span className="text-gray-400 font-medium">Attempt {attempts.length - index}</span>
                          <span className="text-gray-500 text-xs">{new Date(attempt.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                          <span className={`font-bold px-2 py-1 rounded-md ${attempt.score === attempt.total ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'}`}>
                            {attempt.score} / {attempt.total}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 rounded-xl border border-dashed border-white/10 text-center">
                      <p className="text-sm text-gray-500 italic">No attempts yet.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <Link 
                  href={`/test/${test.id}`}
                  className="w-full text-center bg-blue-600 hover:bg-blue-500 text-white px-6 py-3.5 rounded-xl font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all active:scale-[0.98] tracking-wide"
                >
                  Start Assessment
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
