'use client';

import { useState, use } from 'react';
import { tests } from '@/data/tests';
import Link from 'next/link';

export default function TestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const test = tests.find((t) => t.id === id);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number[]>>({});
  const [questionStatus, setQuestionStatus] = useState<Record<string, 'correct' | 'incorrect'>>({});
  const [testCompleted, setTestCompleted] = useState(false);
  const [score, setScore] = useState(0);

  if (!test) {
    return <div className="min-h-screen p-8 flex items-center justify-center text-gray-400">Test not found.</div>;
  }

  const q = test.questions[currentQuestionIndex];
  const isMsq = q?.type === 'msq';
  const userAnswers = answers[q?.id] || [];
  const isQuestionAnswered = questionStatus[q?.id] !== undefined;

  const handleOptionToggle = (optionIndex: number) => {
    if (isQuestionAnswered || testCompleted) return;

    setAnswers((prev) => {
      const current = prev[q.id] || [];
      if (isMsq) {
        if (current.includes(optionIndex)) {
          return { ...prev, [q.id]: current.filter((i) => i !== optionIndex) };
        } else {
          return { ...prev, [q.id]: [...current, optionIndex] };
        }
      } else {
        return { ...prev, [q.id]: [optionIndex] };
      }
    });

    if (!isMsq) {
      checkAnswer([optionIndex]);
    }
  };

  const checkAnswer = (overrideAnswers?: number[]) => {
    if (isQuestionAnswered) return;
    
    const ansToCheck = overrideAnswers || answers[q.id] || [];
    if (ansToCheck.length === 0) return;

    const isCorrect = 
      q.correctAnswers.length === ansToCheck.length &&
      q.correctAnswers.every((ans) => ansToCheck.includes(ans));
    
    if (isCorrect) {
      setScore((s) => s + 1);
    }
    
    setQuestionStatus((prev) => ({
      ...prev,
      [q.id]: isCorrect ? 'correct' : 'incorrect'
    }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < test.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishTest();
    }
  };

  const finishTest = async () => {
    setTestCompleted(true);
    const finalScore = score + (questionStatus[q.id] === 'correct' && !isQuestionAnswered ? 1 : 0);
    
    // Save to server-side history API
    const attempt = {
      date: new Date().toISOString(),
      score: finalScore,
      total: test.questions.length,
    };

    try {
      await fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ testId: test.id, attempt }),
      });
    } catch (err) {
      console.error('Failed to save history', err);
    }
  };

  if (testCompleted) {
    const isPerfect = score === test.questions.length;
    return (
      <main className="min-h-screen p-6 sm:p-12 max-w-4xl mx-auto font-sans text-gray-100 flex flex-col">
        <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-600/10 to-transparent -z-10 pointer-events-none" />
        
        <div className="flex items-center justify-between mb-12">
          <Link href="/" className="text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-2 transition-colors">
            <span>&larr;</span> Dashboard
          </Link>
          <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium tracking-wider uppercase text-gray-400">
            {test.title}
          </div>
        </div>

        <div className="flex-1 flex justify-center items-center">
          <div className="relative w-full max-w-lg text-center p-12 bg-[#111113] rounded-[2rem] shadow-2xl border border-white/5 overflow-hidden">
            <div className={`absolute top-0 inset-x-0 h-1 ${isPerfect ? 'bg-green-500' : 'bg-blue-500'} shadow-[0_0_20px_rgba(255,255,255,0.2)]`} />
            
            <h2 className="text-4xl font-extrabold mb-8 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-400">
              Assessment<br/>Complete
            </h2>
            
            <div className={`mb-12 inline-flex items-center justify-center w-48 h-48 rounded-full border-4 ${isPerfect ? 'border-green-500/30' : 'border-blue-500/30'} bg-black/50 shadow-inner`}>
              <div className="flex flex-col items-center">
                <span className={`text-6xl font-black ${isPerfect ? 'text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.4)]' : 'text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.4)]'}`}>
                  {score}
                </span>
                <div className="w-12 h-px bg-white/20 my-2" />
                <span className="text-2xl text-gray-400 font-medium">{test.questions.length}</span>
              </div>
            </div>

            <Link 
              href="/"
              className="block w-full py-4 bg-gray-100 hover:bg-white text-black font-bold uppercase tracking-wider rounded-xl transition-all active:scale-[0.98]"
            >
              Return Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const isCurrentMsq = test.questions[currentQuestionIndex].type === 'msq';
  
  return (
    <main className="min-h-screen p-6 sm:p-12 max-w-4xl mx-auto font-sans text-gray-100">
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-600/10 to-transparent -z-10 pointer-events-none" />

      <div className="flex items-center justify-between mb-12">
        <Link href="/" className="text-gray-400 hover:text-white hover:underline flex items-center gap-2 transition-colors">
          <span>&larr;</span> Dashboard
        </Link>
        <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-semibold tracking-wider text-gray-300">
          {test.title}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 text-sm font-medium">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-lg tracking-wide uppercase">
            Question {currentQuestionIndex + 1} / {test.questions.length}
          </div>
          <div className="px-3 py-1.5 bg-white/5 text-gray-300 border border-white/10 rounded-lg tracking-wide">
            Score: <span className="text-white font-bold">{score}</span>
          </div>
        </div>
        
        <div className="px-3 py-1.5 bg-[#1a1a1e] border border-white/5 rounded-lg text-gray-400 tracking-wider">
          {isCurrentMsq ? (
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded bg-purple-500 animate-pulse" /> Multiple Select </span>
          ) : (
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" /> Single Select </span>
          )}
        </div>
      </div>

      <div className="space-y-8">
        <div className={`relative p-8 sm:p-10 rounded-[2rem] bg-[#111113] border shadow-2xl transition-all duration-500 ${isQuestionAnswered ? (questionStatus[q.id] === 'correct' ? 'border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.05)]' : 'border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.05)]') : 'border-white/10'}`}>
          <h3 className="font-medium text-xl sm:text-2xl mb-8 leading-relaxed text-gray-100">
             {q.text}
          </h3>
          
          <div className="space-y-4">
            {q.options.map((opt, optIdx) => {
              const isSelected = userAnswers.includes(optIdx);
              const isCorrectAnswer = q.correctAnswers.includes(optIdx);
              
              let optionClass = 'border-white/10 hover:border-blue-500/40 hover:bg-blue-500/5 cursor-pointer bg-white/5';  
              let textClass = 'text-gray-300';
              
              if (isQuestionAnswered) {
                optionClass = 'cursor-default transition-all duration-300 ';
                if (isCorrectAnswer && isSelected) {
                  optionClass += 'bg-green-500/10 border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.15)] ring-1 ring-green-500/20';
                  textClass = 'text-green-300 font-medium';
                } else if (isCorrectAnswer && !isSelected) {
                  optionClass += 'bg-green-500/5 border-green-500/30 border-dashed opacity-80';
                  textClass = 'text-green-200/80';
                } else if (!isCorrectAnswer && isSelected) {
                  optionClass += 'bg-red-500/10 border-red-500/50 ring-1 ring-red-500/20';
                  textClass = 'text-red-300 font-medium';
                } else {
                  optionClass += 'border-white/5 bg-transparent opacity-40 grayscale';
                  textClass = 'text-gray-500';
                }
              } else if (isSelected) {
                optionClass = 'bg-blue-600/10 border-blue-500/50 ring-1 ring-blue-500/20 shadow-[0_0_15px_rgba(37,99,235,0.1)] cursor-pointer';
                textClass = 'text-blue-100 font-medium';
              }

              return (
                <button
                  key={optIdx}
                  onClick={() => handleOptionToggle(optIdx)}
                  className={`w-full text-left p-5 border rounded-2xl transition-all duration-300 flex items-start gap-4 ${optionClass}`}
                  disabled={isQuestionAnswered}
                >
                  <div className={`mt-0.5 w-6 h-6 flex flex-shrink-0 items-center justify-center border transition-colors ${isCurrentMsq ? 'rounded-md' : 'rounded-full'} ${isSelected ? (isQuestionAnswered ? (isCorrectAnswer ? 'border-green-400 bg-green-500/20' : 'border-red-400 bg-red-500/20') : 'border-blue-400 bg-blue-500/20') : 'border-gray-600 bg-black/20'}`}>
                    {isSelected && (
                      <div className={`w-2.5 h-2.5 rounded-[2px] ${isQuestionAnswered ? (isCorrectAnswer ? 'bg-green-400' : 'bg-red-400') : 'bg-blue-400'}`} />
                    )}
                  </div>
                  <span className={`flex-1 text-lg leading-relaxed ${textClass}`}>{opt}</span>
                </button>
              );
            })}
          </div>
          
          {isQuestionAnswered && (
            <div className="mt-8 pt-6 border-t border-white/10 animate-in fade-in slide-in-from-bottom-2 duration-500">
              {questionStatus[q.id] === 'correct' ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500/20 text-green-400">✓</div>
                  <p className="text-green-400 font-semibold text-lg tracking-wide">Excellent! That&apos;s correct.</p>
                </div>
              ) : (
                <div className="flex items-start gap-4 p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-500/20 text-red-400 shrink-0">✗</div>
                  <div>
                    <p className="text-red-400 font-semibold text-lg mb-1 tracking-wide">Incorrect</p>
                    <p className="text-red-200/80 leading-relaxed">
                      The correct answer is: <span className="font-semibold text-white">{q.correctAnswers.map(ans => q.options[ans]).join(' AND ')}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mt-12 flex justify-end">
        {!isQuestionAnswered && isMsq && (
          <button 
            onClick={() => checkAnswer()}
            disabled={userAnswers.length === 0}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-white/5 disabled:text-gray-500 disabled:border disabled:border-white/5 disabled:shadow-none text-white font-bold tracking-wide uppercase rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all active:scale-95"
          >
            Submit Answer
          </button>
        )}
        {isQuestionAnswered && (
          <button 
            onClick={nextQuestion}
            className="px-8 py-4 bg-white hover:bg-gray-200 text-black font-bold tracking-wide uppercase rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all active:scale-95"
          >
            {currentQuestionIndex < test.questions.length - 1 ? 'Next Question \u2192' : 'View Results'}
          </button>
        )}
      </div>
    </main>
  );
}
