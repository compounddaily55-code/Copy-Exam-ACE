
import React from 'react';
import { Exam } from '../types';

interface SyllabusViewProps {
  exams: Exam[];
}

const SyllabusView: React.FC<SyllabusViewProps> = ({ exams }) => {
  return (
    <div className="space-y-10 pb-20">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
        <h2 className="text-3xl font-black text-slate-900 mb-2">2026 Syllabus Roadmap</h2>
        <p className="text-slate-500 font-medium">Topic-wise weightage and importance mapped from 15 years of PYPs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {exams.map(exam => (
          <div key={exam.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">{exam.name}</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{exam.category} Target</p>
              </div>
              {exam.upcomingDate && (
                <div className="bg-blue-600 px-3 py-1 rounded-lg text-xs font-black">
                  EXPECTED: {exam.upcomingDate}
                </div>
              )}
            </div>
            
            <div className="p-8 space-y-8">
              {exam.syllabus.length > 0 ? exam.syllabus.map((syl, idx) => (
                <div key={idx} className="space-y-4">
                  <h4 className="text-blue-600 font-black text-xs uppercase tracking-widest border-b border-blue-50 pb-2 flex justify-between">
                    <span>{syl.subject}</span>
                    <span>Expected Qs</span>
                  </h4>
                  <div className="space-y-3">
                    {syl.topics.map((topic, tidx) => (
                      <div key={tidx} className="flex justify-between items-center group p-2 hover:bg-slate-50 rounded-xl transition-all">
                        <div className="flex items-center space-x-3">
                          <div className={`w-2 h-2 rounded-full ${
                            topic.importance === 'High' ? 'bg-red-500' : topic.importance === 'Medium' ? 'bg-amber-500' : 'bg-green-500'
                          }`}></div>
                          <span className="text-slate-700 font-semibold">{topic.topicName}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                           <span className="text-slate-400 text-sm font-bold">{topic.expectedQuestions}</span>
                           <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
                             topic.importance === 'High' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-400'
                           }`}>{topic.importance}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )) : (
                <div className="text-center py-10 text-slate-400 font-medium italic">
                  Syllabus details being finalized for the 2026 notification.
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SyllabusView;
