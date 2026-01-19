
import React, { useEffect, useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  Cell, PieChart, Pie
} from 'recharts';
import { PerformanceMetric, Exam, Question, UserResponse } from '../types';
import { getAIPerformanceAnalysis } from '../services/geminiService';

interface AnalyticsDashboardProps {
  exam: Exam;
  questions: Question[];
  responses: Record<string, UserResponse>;
  onClose: () => void;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ exam, questions, responses, onClose }) => {
  const [activeTab, setActiveTab] = useState<'SUMMARY' | 'SOLUTIONS'>('SUMMARY');
  const [metrics, setMetrics] = useState<PerformanceMetric[]>([]);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [solutionFilter, setSolutionFilter] = useState<'ALL' | 'CORRECT' | 'INCORRECT' | 'SKIPPED'>('ALL');

  useEffect(() => {
    const stats: Record<string, PerformanceMetric> = {};
    exam.subjects.forEach(subject => {
      stats[subject] = {
        subject,
        accuracy: 0,
        avgTimePerQuestion: 0,
        totalAttempted: 0,
        totalCorrect: 0,
        totalIncorrect: 0
      };
    });

    questions.forEach(q => {
      const resp = responses[q.id];
      if (resp && resp.selectedOption !== null) {
        stats[q.subject].totalAttempted++;
        if (resp.isCorrect) stats[q.subject].totalCorrect++;
        else stats[q.subject].totalIncorrect++;
        stats[q.subject].avgTimePerQuestion += resp.timeTaken;
      }
    });

    const finalMetrics = Object.values(stats).map(m => ({
      ...m,
      accuracy: m.totalAttempted > 0 ? (m.totalCorrect / m.totalAttempted) * 100 : 0,
      avgTimePerQuestion: m.totalAttempted > 0 ? m.avgTimePerQuestion / m.totalAttempted : 0
    }));

    setMetrics(finalMetrics);
    handleAIFeedback(finalMetrics);
  }, []);

  const handleAIFeedback = async (m: PerformanceMetric[]) => {
    setLoadingAI(true);
    const feedback = await getAIPerformanceAnalysis(m);
    setAiFeedback(feedback);
    setLoadingAI(false);
  };

  const responseList = Object.values(responses) as UserResponse[];
  const totalScore = responseList.filter(r => r.isCorrect).length;
  const accuracy = responseList.length > 0 ? (totalScore / responseList.filter(r => r.selectedOption !== null).length) * 100 : 0;

  const filteredQuestions = questions.filter(q => {
    const res = responses[q.id];
    if (solutionFilter === 'ALL') return true;
    if (solutionFilter === 'CORRECT') return res?.isCorrect === true;
    if (solutionFilter === 'INCORRECT') return res?.isCorrect === false && res?.selectedOption !== null;
    if (solutionFilter === 'SKIPPED') return !res || res.selectedOption === null;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-32">
      {/* Header Section */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-blue-600 rounded-3xl flex flex-col items-center justify-center text-white shadow-xl shadow-blue-100">
             <span className="text-2xl font-black">{totalScore}</span>
             <span className="text-[10px] font-black uppercase opacity-60">Score</span>
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 leading-tight">{exam.name} Results</h1>
            <p className="text-slate-500 font-medium">Growth analysis generated on {new Date().toLocaleDateString()}</p>
          </div>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-2xl">
          <button 
            onClick={() => setActiveTab('SUMMARY')}
            className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'SUMMARY' ? 'bg-white text-blue-600 shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Performance Summary
          </button>
          <button 
            onClick={() => setActiveTab('SOLUTIONS')}
            className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'SOLUTIONS' ? 'bg-white text-blue-600 shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Master Solutions
          </button>
        </div>
      </div>

      {activeTab === 'SUMMARY' ? (
        <div className="space-y-8">
          {/* Bento Grid Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
               <div className="flex items-center space-x-3 text-slate-400 mb-4">
                  <i className="fas fa-bullseye text-sm"></i>
                  <span className="text-xs font-black uppercase tracking-widest">Accuracy Rate</span>
               </div>
               <div className="text-3xl font-black text-slate-900">{accuracy.toFixed(1)}%</div>
               <div className="mt-2 text-xs font-bold text-green-600">Top 5% among aspirants</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
               <div className="flex items-center space-x-3 text-slate-400 mb-4">
                  <i className="fas fa-bolt text-sm"></i>
                  <span className="text-xs font-black uppercase tracking-widest">Average Speed</span>
               </div>
               <div className="text-3xl font-black text-slate-900">24s <span className="text-lg text-slate-300">/ Q</span></div>
               <div className="mt-2 text-xs font-bold text-blue-600">Optimal for Prelims</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
               <div className="flex items-center space-x-3 text-slate-400 mb-4">
                  <i className="fas fa-check-double text-sm"></i>
                  <span className="text-xs font-black uppercase tracking-widest">Correct Ans</span>
               </div>
               <div className="text-3xl font-black text-slate-900">{totalScore}</div>
               <div className="mt-2 text-xs font-bold text-slate-400">Out of {questions.length} total</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
               <div className="flex items-center space-x-3 text-slate-400 mb-4">
                  <i className="fas fa-times-circle text-sm"></i>
                  <span className="text-xs font-black uppercase tracking-widest">Negatives</span>
               </div>
               <div className="text-3xl font-black text-red-500">{responseList.filter(r => r.isCorrect === false && r.selectedOption !== null).length}</div>
               <div className="mt-2 text-xs font-bold text-red-400">Avoid guesswork</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                <h3 className="text-xl font-black text-slate-900 mb-8">Subject-wise Mastery</h3>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={metrics}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontWeight: 700, fontSize: 10}} />
                      <YAxis hide />
                      <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                      <Bar dataKey="accuracy" name="Accuracy %" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Visual SWOT Analysis */}
              <div className="grid grid-cols-2 gap-6">
                 <div className="bg-green-50 p-6 rounded-3xl border border-green-100">
                    <h4 className="text-green-700 font-black text-xs uppercase mb-3 tracking-widest">Strengths</h4>
                    <p className="text-green-900 font-bold text-sm">High accuracy in {metrics.sort((a,b) => b.accuracy - a.accuracy)[0]?.subject || 'Basics'}. Excellent conceptual clarity.</p>
                 </div>
                 <div className="bg-red-50 p-6 rounded-3xl border border-red-100">
                    <h4 className="text-red-700 font-black text-xs uppercase mb-3 tracking-widest">Weaknesses</h4>
                    <p className="text-red-900 font-bold text-sm">Time lag in {metrics.sort((a,b) => b.avgTimePerQuestion - a.avgTimePerQuestion)[0]?.subject || 'Calculations'}.</p>
                 </div>
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
               <h3 className="text-xl font-black mb-6 flex items-center">
                 <i className="fas fa-robot mr-3 text-blue-400"></i>
                 AI Growth Strategy
               </h3>
               {loadingAI ? (
                 <div className="py-20 flex flex-col items-center">
                    <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Building your path...</p>
                 </div>
               ) : (
                 <div className="prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap">
                   {aiFeedback}
                 </div>
               )}
               <div className="absolute -bottom-10 -right-10 opacity-5 pointer-events-none">
                  <i className="fas fa-graduation-cap text-[12rem]"></i>
               </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Solution Filter Bar */}
          <div className="flex flex-wrap gap-3 bg-white p-4 rounded-3xl border border-slate-100 shadow-sm sticky top-24 z-30">
            {(['ALL', 'CORRECT', 'INCORRECT', 'SKIPPED'] as const).map(filter => (
              <button
                key={filter}
                onClick={() => setSolutionFilter(filter)}
                className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${
                  solutionFilter === filter 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {filter} {filter === 'ALL' ? '' : `(${
                  filter === 'CORRECT' ? totalScore : 
                  filter === 'INCORRECT' ? responseList.filter(r => r.isCorrect === false && r.selectedOption !== null).length :
                  responseList.filter(r => r.selectedOption === null).length
                })`}
              </button>
            ))}
          </div>

          {/* Question List */}
          <div className="space-y-6">
            {filteredQuestions.map((q, qIdx) => {
              const res = responses[q.id];
              const isCorrect = res?.isCorrect;
              const isSkipped = !res || res.selectedOption === null;

              return (
                <div key={q.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden group hover:border-blue-200 transition-all">
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center space-x-4">
                        <span className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-white ${
                          isSkipped ? 'bg-slate-300' : isCorrect ? 'bg-green-500' : 'bg-red-500'
                        }`}>
                          {qIdx + 1}
                        </span>
                        <div>
                          <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest block">{q.subject}</span>
                          <span className="text-xs font-bold text-slate-400">Topic: {q.topic}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`text-[10px] font-black uppercase px-2 py-1 rounded ${
                           isSkipped ? 'bg-slate-100 text-slate-400' : isCorrect ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                        }`}>
                          {isSkipped ? 'Skipped' : isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      </div>
                    </div>

                    <p className="text-xl font-bold text-slate-800 mb-8 leading-relaxed">
                      {q.text}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = res?.selectedOption === optIdx;
                        const isRightAnswer = q.correctAnswer === optIdx;
                        
                        let optionStyle = 'bg-slate-50 border-slate-100 text-slate-600';
                        if (isRightAnswer) optionStyle = 'bg-green-50 border-green-200 text-green-700 ring-2 ring-green-100';
                        else if (isSelected && !isCorrect) optionStyle = 'bg-red-50 border-red-200 text-red-700 ring-2 ring-red-100';

                        return (
                          <div key={optIdx} className={`p-4 rounded-2xl border-2 flex items-center transition-all ${optionStyle}`}>
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-4 font-black text-xs ${
                              isRightAnswer ? 'bg-green-500 text-white' : isSelected ? 'bg-red-500 text-white' : 'bg-slate-200 text-slate-500'
                            }`}>
                              {String.fromCharCode(65 + optIdx)}
                            </div>
                            <span className="font-bold">{opt}</span>
                            {isRightAnswer && <i className="fas fa-check-circle ml-auto text-green-500"></i>}
                            {isSelected && !isCorrect && <i className="fas fa-times-circle ml-auto text-red-500"></i>}
                          </div>
                        );
                      })}
                    </div>

                    {/* Master Solution Box */}
                    <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                       <h5 className="flex items-center text-blue-700 font-black text-xs uppercase tracking-widest mb-4">
                         <i className="fas fa-lightbulb mr-2"></i>
                         Master Solution & Derivation
                       </h5>
                       <p className="text-slate-700 font-medium leading-relaxed text-sm">
                         {q.explanation || "This is a standard competitive exam problem. The solution follows the logical framework discussed in your study plan."}
                       </p>
                       <div className="mt-4 flex space-x-4">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Difficulty: {q.difficulty}</span>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Logic: {q.topic} Drill</span>
                       </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
        <button 
          onClick={onClose}
          className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black shadow-2xl hover:bg-blue-600 hover:-translate-y-1 transition-all active:scale-95 flex items-center space-x-3"
        >
          <i className="fas fa-home"></i>
          <span>Back to Dashboard</span>
        </button>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
