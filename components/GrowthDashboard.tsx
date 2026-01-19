
import React, { useEffect, useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  RadarChart, PolarGrid, PolarAngleAxis, Radar, AreaChart, Area
} from 'recharts';
// Fix: Removed non-existent export AbilityScores and unused Subject from types import
import { ExamAttempt } from '../types';
import { generateStudyPlan } from '../services/geminiService';

interface GrowthDashboardProps {
  history: ExamAttempt[];
}

const GrowthDashboard: React.FC<GrowthDashboardProps> = ({ history }) => {
  const [studyPlan, setStudyPlan] = useState<string>('');
  const [loadingPlan, setLoadingPlan] = useState(false);

  useEffect(() => {
    const fetchPlan = async () => {
      if (history.length > 0) {
        setLoadingPlan(true);
        const plan = await generateStudyPlan(history);
        setStudyPlan(plan);
        setLoadingPlan(false);
      }
    };
    fetchPlan();
  }, [history]);

  // Mock score trend data
  const scoreTrendData = history.slice().reverse().map((h, i) => ({
    attempt: i + 1,
    score: (h.score / h.totalQuestions) * 100,
    name: h.examName
  }));

  // Ability scores (mocked based on history)
  const abilityData = [
    { subject: 'Speed', value: 72 },
    { subject: 'Accuracy', value: 85 },
    { subject: 'Consistency', value: 64 },
    { subject: 'Knowledge', value: 91 },
    { subject: 'Logic', value: 78 },
  ];

  return (
    <div className="space-y-10 pb-20">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Growth Story</h2>
          <p className="text-slate-500 font-medium">Visualizing your improvement journey with ExamAce AI.</p>
        </div>
        <div className="bg-green-50 text-green-700 px-6 py-3 rounded-2xl font-black text-sm border border-green-100 mt-4 md:mt-0">
          <i className="fas fa-trending-up mr-2"></i>
          +12.4% Progress this month
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Score Progression */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center">
            <i className="fas fa-chart-line mr-3 text-blue-500"></i>
            Score Progression (%)
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scoreTrendData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="attempt" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontWeight: 600, fontSize: 12}} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontWeight: 600, fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`${value.toFixed(1)}%`, 'Score']}
                />
                <Area type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Ability Radar */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <h3 className="text-xl font-black text-slate-900 mb-8">Ability Blueprint</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={abilityData}>
                <PolarGrid stroke="#f1f5f9" />
                <PolarAngleAxis dataKey="subject" tick={{fill: '#64748b', fontSize: 11, fontWeight: 700}} />
                <Radar name="Ability" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-6 text-xs text-slate-400 text-center font-bold leading-relaxed">
            Your <span className="text-blue-600 font-black">Knowledge</span> is exceptional. Focus on <span className="text-orange-500 font-black">Consistency</span> to avoid negative marking.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Study Plan */}
        <div className="lg:col-span-2 bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-xl shadow-blue-900/20 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-6 flex items-center">
              <i className="fas fa-magic mr-3 text-amber-400"></i>
              Personalized AI Study Plan (Week 1)
            </h3>
            
            {loadingPlan ? (
              <div className="py-20 flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-slate-400 font-bold animate-pulse uppercase tracking-widest text-sm">Crafting your roadmap...</p>
              </div>
            ) : (
              <div className="prose prose-invert prose-blue max-w-none prose-sm leading-relaxed whitespace-pre-wrap">
                {studyPlan || "Complete 2-3 mock tests to unlock your first personalized AI roadmap."}
              </div>
            )}
          </div>
          <div className="absolute -bottom-10 -right-10 opacity-5 pointer-events-none">
            <i className="fas fa-graduation-cap text-[15rem]"></i>
          </div>
        </div>

        {/* Topic Mastery */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
           <h3 className="text-xl font-black text-slate-900 mb-8">Syllabus Mastery</h3>
           <div className="space-y-6">
              {[
                { label: 'Data Interpretation', val: 88 },
                { label: 'Puzzle Solving', val: 42 },
                { label: 'Syllogism', val: 95 },
                { label: 'Current Affairs', val: 20 },
              ].map(mastery => (
                <div key={mastery.label} className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-700">{mastery.label}</span>
                    <span className="text-blue-600">{mastery.val}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full transition-all duration-1000" style={{width: `${mastery.val}%`}}></div>
                  </div>
                </div>
              ))}
           </div>
           <button className="w-full mt-10 py-4 bg-slate-50 text-slate-900 font-black rounded-2xl hover:bg-blue-600 hover:text-white transition-all">Optimize Weak Topics</button>
        </div>
      </div>
    </div>
  );
};

export default GrowthDashboard;
