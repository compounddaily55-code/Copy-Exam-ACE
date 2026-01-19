
import React, { useState, useEffect } from 'react';
import { Question, Exam, UserResponse } from '../types';

interface TestInterfaceProps {
  exam: Exam;
  questions: Question[];
  onComplete: (responses: Record<string, UserResponse>) => void;
  onExit: () => void;
}

const TestInterface: React.FC<TestInterfaceProps> = ({ exam, questions, onComplete, onExit }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(exam.durationMinutes * 60);
  const [responses, setResponses] = useState<Record<string, UserResponse>>({});
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev <= 0 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Automatic submission when time runs out
  useEffect(() => {
    if (timeLeft === 0) {
      onComplete(responses);
    }
  }, [timeLeft]);

  const currentQuestion = questions[currentIdx];

  const handleAction = (optionIdx: number | null, isMarked: boolean = false) => {
    const now = Date.now();
    const timeSpent = Math.floor((now - questionStartTime) / 1000);
    
    setResponses(prev => ({
      ...prev,
      [currentQuestion.id]: {
        questionId: currentQuestion.id,
        selectedOption: optionIdx,
        timeTaken: (prev[currentQuestion.id]?.timeTaken || 0) + timeSpent,
        isCorrect: optionIdx === null ? null : optionIdx === currentQuestion.correctAnswer,
        markedForReview: isMarked
      }
    }));
    setQuestionStartTime(now);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setQuestionStartTime(Date.now());
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
      setQuestionStartTime(Date.now());
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-screen bg-slate-100 overflow-hidden font-sans">
      {/* Test Header */}
      <div className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center border-b border-slate-700 shadow-xl z-50">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-600 px-3 py-1 rounded-md text-[10px] font-black tracking-widest uppercase">Live CBT</div>
          <h1 className="text-xl font-bold tracking-tight">{exam.name}</h1>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className={`flex items-center space-x-3 px-4 py-2 rounded-xl border transition-all ${timeLeft < 300 ? 'bg-red-500/20 border-red-500 text-red-500 animate-pulse' : 'bg-slate-800 border-slate-700 text-white'}`}>
            <i className="fas fa-clock"></i>
            <span className="text-xl font-mono font-black">{formatTime(timeLeft)}</span>
          </div>
          <button 
            onClick={() => onComplete(responses)}
            className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-xl font-bold transition-all shadow-lg active:scale-95"
          >
            Submit Set
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Question Panel */}
        <div className="flex-1 p-10 overflow-y-auto bg-white shadow-inner">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-10">
              <div className="space-y-1">
                <span className="text-blue-600 font-black text-xs uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full">
                  {currentQuestion.subject}
                </span>
                <h2 className="text-slate-400 text-sm font-bold block mt-2">Topic: {currentQuestion.topic}</h2>
              </div>
              <div className="text-slate-400 font-bold text-sm">
                Question <span className="text-slate-900 font-black text-lg">{currentIdx + 1}</span> of {questions.length}
              </div>
            </div>

            <div className="mb-12">
              <p className="text-2xl leading-relaxed text-slate-800 font-medium mb-12">
                {currentQuestion.text}
              </p>
              
              <div className="grid grid-cols-1 gap-4">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = responses[currentQuestion.id]?.selectedOption === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleAction(idx, responses[currentQuestion.id]?.markedForReview)}
                      className={`group w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50 ring-4 ring-blue-100'
                          : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-5 font-black text-lg transition-all ${
                        isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="text-lg text-slate-700 font-medium">{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-between items-center pt-8 border-t border-slate-100">
               <div className="flex space-x-4">
                 <button 
                   onClick={() => handleAction(responses[currentQuestion.id]?.selectedOption ?? null, !responses[currentQuestion.id]?.markedForReview)}
                   className={`px-6 py-3 rounded-xl font-bold transition-all border-2 ${
                     responses[currentQuestion.id]?.markedForReview 
                     ? 'bg-purple-600 border-purple-600 text-white shadow-md' 
                     : 'bg-white border-slate-200 text-slate-600 hover:border-purple-200 hover:bg-purple-50'
                   }`}
                 >
                   {responses[currentQuestion.id]?.markedForReview ? 'Unmark Review' : 'Mark Review'}
                 </button>
                 <button 
                   onClick={() => handleAction(null, false)}
                   className="px-6 py-3 bg-white border-2 border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-all"
                 >
                   Clear
                 </button>
               </div>
               
               <div className="flex space-x-4">
                  <button 
                    onClick={handlePrev}
                    disabled={currentIdx === 0}
                    className="px-8 py-3 bg-slate-100 text-slate-600 rounded-xl font-black disabled:opacity-30 hover:bg-slate-200 transition-all"
                  >
                    Back
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={currentIdx === questions.length - 1}
                    className="px-10 py-3 bg-blue-600 text-white rounded-xl font-black shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-30"
                  >
                    Save & Next
                  </button>
               </div>
            </div>
          </div>
        </div>

        {/* Status Palette Panel */}
        <div className="w-80 bg-slate-50 border-l border-slate-200 flex flex-col h-full">
           <div className="p-6 border-b border-slate-200">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Exam Palette</h3>
              <div className="grid grid-cols-5 gap-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {questions.map((q, i) => {
                  const res = responses[q.id];
                  let bgColor = 'bg-white border-slate-200 text-slate-400';
                  if (res?.markedForReview) bgColor = 'bg-purple-600 border-purple-600 text-white';
                  else if (res?.selectedOption !== undefined && res.selectedOption !== null) bgColor = 'bg-green-500 border-green-500 text-white';
                  
                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        setCurrentIdx(i);
                        setQuestionStartTime(Date.now());
                      }}
                      className={`w-full aspect-square rounded-lg border-2 flex items-center justify-center font-bold text-xs transition-all ${
                        currentIdx === i ? 'ring-2 ring-blue-600 border-blue-600 z-10' : ''
                      } ${bgColor}`}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>
           </div>

           <div className="flex-1 p-6 space-y-4 overflow-y-auto">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-4">Progress Tracker</h4>
                 <div className="space-y-3">
                    <div className="flex justify-between items-center">
                       <span className="text-xs font-bold text-slate-500">Answered</span>
                       <span className="text-sm font-black text-green-600">{(Object.values(responses) as UserResponse[]).filter(r => r.selectedOption !== null).length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-xs font-bold text-slate-500">Review</span>
                       <span className="text-sm font-black text-purple-600">{(Object.values(responses) as UserResponse[]).filter(r => r.markedForReview).length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-xs font-bold text-slate-500">Remaining</span>
                       <span className="text-sm font-black text-slate-400">{questions.length - (Object.values(responses) as UserResponse[]).filter(r => r.selectedOption !== null).length}</span>
                    </div>
                 </div>
              </div>
              
              <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 text-indigo-800">
                 <div className="flex items-center space-x-2 mb-2">
                    <i className="fas fa-lightbulb text-indigo-400"></i>
                    <span className="font-bold text-[10px] uppercase tracking-widest">Strategy</span>
                 </div>
                 <p className="text-[10px] leading-relaxed font-medium opacity-80">
                   You are averaging <b>{(timeLeft > 0 ? (exam.durationMinutes * 60 - timeLeft) / (Math.max(1, Object.keys(responses).length)) : 0).toFixed(0)}s</b> per question. Optimal speed is 50-60s.
                 </p>
              </div>
           </div>
        </div>
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default TestInterface;
