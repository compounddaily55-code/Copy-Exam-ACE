
import React, { useState, useEffect } from 'react';
import { EXAMS, generateMockQuestions } from './constants';
import { Exam, Question, UserResponse, ViewState, ExamAttempt, Subject, User } from './types';
import Sidebar from './components/Sidebar';
import TestInterface from './components/TestInterface';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import AITutor from './components/AITutor';
import SyllabusView from './components/SyllabusView';
import GrowthDashboard from './components/GrowthDashboard';
import Auth from './components/Auth';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<ViewState>('DASHBOARD');
  const [activeTest, setActiveTest] = useState<{ exam: Exam, questions: Question[] } | null>(null);
  const [examResult, setExamResult] = useState<{ exam: Exam, questions: Question[], responses: Record<string, UserResponse> } | null>(null);
  const [history, setHistory] = useState<ExamAttempt[]>([]);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [tempTargetExamIds, setTempTargetExamIds] = useState<string[]>([]);
  const [seenQuestionIds, setSeenQuestionIds] = useState<string[]>([]);

  // Load history and seen questions from local storage on mount
  useEffect(() => {
    const storedHistory = localStorage.getItem('examace_history');
    if (storedHistory) setHistory(JSON.parse(storedHistory));

    const storedSeen = localStorage.getItem('examace_seen_ids');
    if (storedSeen) setSeenQuestionIds(JSON.parse(storedSeen));
  }, []);

  // Save state to local storage when it changes
  useEffect(() => {
    localStorage.setItem('examace_history', JSON.stringify(history));
    localStorage.setItem('examace_seen_ids', JSON.stringify(seenQuestionIds));
  }, [history, seenQuestionIds]);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
  };

  const handleLogout = () => {
    setUser(null);
    setHistory([]);
    setView('DASHBOARD');
  };

  const startExam = (exam: Exam) => {
    // Pass seenQuestionIds to ensure uniqueness
    const questions = generateMockQuestions(exam, seenQuestionIds);
    
    // Update seen list with current set
    const currentBatchIds = questions.map(q => q.id);
    setSeenQuestionIds(prev => Array.from(new Set([...prev, ...currentBatchIds])));
    
    setActiveTest({ exam, questions });
    setView('TESTING');
  };

  const handleComplete = (responses: Record<string, UserResponse>) => {
    if (activeTest) {
      const score = (Object.values(responses) as UserResponse[]).filter(r => r.isCorrect).length;
      const attempt: ExamAttempt = {
        id: Math.random().toString(36).substr(2, 9),
        examId: activeTest.exam.id,
        examName: activeTest.exam.name,
        timestamp: Date.now(),
        score,
        totalQuestions: activeTest.questions.length,
        responses
      };
      setHistory(prev => [attempt, ...prev]);
      setExamResult({ exam: activeTest.exam, questions: activeTest.questions, responses });
      setActiveTest(null);
      setView('RESULTS');
    }
  };

  const finalizeTargetSelection = (examIds: string[]) => {
    if (user) {
      setUser({ ...user, targetExams: examIds });
      setIsProfileModalOpen(false);
    }
  };

  const toggleExamId = (id: string, current: string[]) => {
    if (current.includes(id)) {
      return current.filter(e => e !== id);
    } else {
      if (current.length < 2) {
        return [...current, id];
      }
      return current;
    }
  };

  const getTargetExamsList = () => {
    return EXAMS.filter(e => user?.targetExams.includes(e.id));
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  // ONBOARDING SELECTION
  if (user.targetExams.length === 0) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600 rounded-full blur-[150px]"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-600 rounded-full blur-[150px]"></div>
        </div>

        <div className="w-full max-w-3xl bg-white rounded-[3rem] p-12 text-slate-900 shadow-2xl relative z-10 border border-slate-100 overflow-y-auto max-h-[90vh]">
           <div className="text-center mb-10">
              <span className="bg-blue-50 text-blue-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">Goal Setting</span>
              <h1 className="text-3xl font-black mb-2">Select Your 2026 Target Goals</h1>
              <p className="text-slate-500 font-medium">Choose between <span className="text-blue-600 font-bold">Prelims</span> (Speed) or <span className="text-indigo-600 font-bold">Mains</span> (Depth). Max 2 targets.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {EXAMS.map(exam => {
                const isSelected = tempTargetExamIds.includes(exam.id);
                return (
                  <button
                    key={exam.id}
                    onClick={() => setTempTargetExamIds(toggleExamId(exam.id, tempTargetExamIds))}
                    className={`p-5 rounded-2xl border-2 text-left transition-all relative group overflow-hidden ${
                      isSelected ? 'bg-blue-600 border-blue-600 text-white shadow-xl' : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-blue-200'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[9px] font-black uppercase tracking-widest opacity-60">{exam.series}</span>
                      <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                        exam.phase.includes('Prelims') || exam.phase.includes('Tier-I') ? 'bg-blue-100 text-blue-700' : 'bg-indigo-100 text-indigo-700'
                      } ${isSelected ? 'bg-white/20 text-white' : ''}`}>
                        {exam.phase}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg leading-tight">{exam.name}</h3>
                    <div className="mt-3 flex items-center space-x-3 text-[10px] font-bold opacity-60">
                      <span><i className="fas fa-clock mr-1"></i>{exam.durationMinutes}m</span>
                      <span><i className="fas fa-list mr-1"></i>{exam.totalQuestions} Qs</span>
                    </div>
                  </button>
                );
              })}
           </div>

           <button 
             disabled={tempTargetExamIds.length === 0}
             onClick={() => finalizeTargetSelection(tempTargetExamIds)}
             className={`w-full py-5 rounded-2xl font-black text-lg transition-all shadow-2xl ${
                tempTargetExamIds.length > 0 
                  ? 'bg-slate-900 text-white hover:bg-blue-600 hover:-translate-y-1' 
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
             }`}
           >
             Initialize Dashboard
           </button>
        </div>
      </div>
    );
  }

  if (view === 'TESTING' && activeTest) {
    return <TestInterface exam={activeTest.exam} questions={activeTest.questions} onComplete={handleComplete} onExit={() => setView('DASHBOARD')} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar user={user} activeView={view} onViewChange={setView} onLogout={handleLogout} />
      
      <main className="pl-64 min-h-screen flex flex-col">
        <header className="h-20 bg-white border-b border-slate-200 px-10 flex items-center justify-between sticky top-0 z-40">
           <h2 className="text-xl font-black text-slate-800 uppercase tracking-widest">
             {view.replace('_', ' ')}
           </h2>
           <div className="flex items-center space-x-6">
              <div 
                className="flex items-center space-x-4 cursor-pointer hover:bg-slate-50 p-2 rounded-2xl transition-all border border-transparent hover:border-slate-100"
                onClick={() => {
                  setTempTargetExamIds(user.targetExams);
                  setIsProfileModalOpen(true);
                }}
              >
                 <div className="text-right">
                    <div className="text-sm font-bold text-slate-900">{user.name}</div>
                    <div className="text-[9px] font-black text-blue-600 uppercase tracking-tighter max-w-[150px] truncate">
                      {getTargetExamsList().map(e => e.name).join(' & ')}
                    </div>
                 </div>
                 <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden relative group">
                    <img src={user.avatar} alt="avatar" />
                    <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <i className="fas fa-edit text-white text-[10px]"></i>
                    </div>
                 </div>
              </div>
           </div>
        </header>

        {isProfileModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsProfileModalOpen(false)}></div>
            <div className="bg-white rounded-[2.5rem] w-full max-w-2xl p-10 relative z-10 shadow-2xl animate-in zoom-in-95 duration-200 border border-slate-100 max-h-[85vh] overflow-y-auto">
               <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">Manage Preparations</h3>
                    <p className="text-slate-400 font-medium text-sm">Switch targets between Phases (Prelims/Mains).</p>
                  </div>
                  <button onClick={() => setIsProfileModalOpen(false)} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors">
                    <i className="fas fa-times"></i>
                  </button>
               </div>
               
               <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-3">
                    {EXAMS.map(exam => {
                      const isSelected = tempTargetExamIds.includes(exam.id);
                      return (
                        <button
                          key={exam.id}
                          onClick={() => setTempTargetExamIds(toggleExamId(exam.id, tempTargetExamIds))}
                          className={`p-4 rounded-2xl text-left border-2 transition-all ${
                            isSelected ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-blue-200'
                          }`}
                        >
                          <div className={`text-[8px] font-black uppercase mb-1 ${isSelected ? 'text-white/70' : 'text-slate-400'}`}>
                            {exam.series} • {exam.phase}
                          </div>
                          <h4 className="font-bold text-sm leading-tight">{exam.name}</h4>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <button 
                      disabled={tempTargetExamIds.length === 0}
                      onClick={() => finalizeTargetSelection(tempTargetExamIds)}
                      className={`w-full py-4 rounded-2xl font-black shadow-xl transition-all ${
                        tempTargetExamIds.length > 0 ? 'bg-slate-900 text-white hover:bg-blue-600' : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      Update Goals
                    </button>
                  </div>
               </div>
            </div>
          </div>
        )}

        <div className="p-10 flex-1">
          {view === 'DASHBOARD' && (
            <div className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                 <div className="lg:col-span-2 bg-gradient-to-br from-blue-900 to-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
                    <div className="relative z-10 space-y-6">
                       <h1 className="text-4xl md:text-5xl font-black leading-tight">Focusing on <span className="text-blue-400">{getTargetExamsList()[0]?.series}</span>.</h1>
                       <p className="text-slate-300 max-w-lg text-lg leading-relaxed">
                          We've tailored the practice engine for <span className="text-white font-bold">{getTargetExamsList()[0]?.phase}</span> difficulty.
                       </p>
                       <div className="flex space-x-4 pt-2">
                         <button onClick={() => setView('GROWTH')} className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black hover:scale-105 transition-all shadow-xl">Analysis</button>
                         <button onClick={() => setView('SYLLABUS')} className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-2xl font-black hover:bg-white/20 transition-all">Syllabus</button>
                       </div>
                    </div>
                    <div className="absolute right-0 bottom-0 p-6 opacity-10 transform translate-y-10 translate-x-10 scale-150">
                       <i className="fas fa-bullseye text-[15rem]"></i>
                    </div>
                 </div>
                 
                 <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 flex flex-col justify-between">
                    <div>
                       <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center">
                         <i className="fas fa-chart-line mr-3 text-blue-500"></i>
                         Today's Goal
                       </h3>
                       <div className="space-y-4">
                         {getTargetExamsList().map(e => (
                           <div key={e.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                              <span className="text-xs font-bold text-slate-700">{e.name}</span>
                              <span className="text-[9px] font-black uppercase text-blue-600">{e.phase}</span>
                           </div>
                         ))}
                       </div>
                    </div>
                    <button onClick={() => setView('GROWTH')} className="w-full py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-blue-600 transition-all shadow-lg mt-8">Full Roadmap</button>
                 </div>
              </div>

              <div className="space-y-6">
                 <div className="flex justify-between items-end">
                    <h2 className="text-2xl font-black text-slate-900">Drills for Selected Phases</h2>
                    <span className="text-sm font-bold text-blue-600 cursor-pointer hover:underline" onClick={() => setView('EXAM_LIBRARY')}>Full Library</span>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {getTargetExamsList().map(exam => (
                      <div key={exam.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden">
                         <div className="absolute top-0 right-0 p-3">
                           <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                             exam.phase.includes('Prelims') ? 'bg-blue-50 text-blue-600' : 'bg-indigo-50 text-indigo-600'
                           }`}>{exam.phase}</span>
                         </div>
                         <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all mb-4">
                            <i className="fas fa-dumbbell text-lg"></i>
                         </div>
                         <h3 className="text-lg font-bold text-slate-900 mb-4 leading-tight">{exam.name}</h3>
                         <button 
                           onClick={() => startExam(exam)}
                           className="w-full bg-slate-900 text-white py-3 rounded-xl font-black group-hover:bg-blue-600 transition-all shadow-md text-sm"
                         >
                           Launch Mock
                         </button>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          )}

          {view === 'GROWTH' && <GrowthDashboard history={history} />}
          {view === 'SYLLABUS' && <SyllabusView exams={EXAMS} />}
          {view === 'EXAM_LIBRARY' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {EXAMS.map(exam => (
                <div key={exam.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col group hover:border-blue-300 transition-all">
                  <div className="flex justify-between items-start mb-6">
                     <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter">{exam.category} • {exam.phase}</span>
                     <div className="text-right">
                       <span className="text-slate-900 text-sm font-black block">{exam.durationMinutes} Mins</span>
                     </div>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4">{exam.name}</h3>
                  <div className="mt-auto">
                    <button onClick={() => startExam(exam)} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black group-hover:bg-blue-600 transition-all shadow-xl">Attempt Now</button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {view === 'AI_TUTOR' && <AITutor />}
          {view === 'RESULTS' && examResult && (
            <AnalyticsDashboard 
              exam={examResult.exam} 
              questions={examResult.questions} 
              responses={examResult.responses} 
              onClose={() => setView('DASHBOARD')} 
            />
          )}
          {view === 'HISTORY' && (
            <div className="space-y-6">
               <h3 className="text-2xl font-black text-slate-900">Attempt Archive</h3>
               {history.length === 0 ? (
                 <div className="text-center py-20 text-slate-400 font-bold">No history found. Start your first mock!</div>
               ) : (
                 history.map(attempt => (
                    <div key={attempt.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between hover:border-blue-200 transition-all">
                      <div className="flex items-center space-x-6">
                          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-black text-xl">
                            {attempt.score}
                          </div>
                          <div>
                            <h4 className="font-black text-slate-900">{attempt.examName}</h4>
                            <p className="text-xs text-slate-400 font-bold">{new Date(attempt.timestamp).toLocaleDateString()}</p>
                          </div>
                      </div>
                      <button onClick={() => setView('GROWTH')} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 text-sm shadow-lg">Analysis</button>
                    </div>
                  ))
               )}
            </div>
          )}
          {view === 'PRACTICE' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Object.values(Subject).map(sub => (
                <div key={sub} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:border-blue-300 transition-all group">
                    <h3 className="text-xl font-black text-slate-900 mb-6">{sub}</h3>
                    <button className="w-full py-4 bg-slate-50 text-slate-900 rounded-2xl font-black group-hover:bg-blue-600 group-hover:text-white transition-all">Launch Drill</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
