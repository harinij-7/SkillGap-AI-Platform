import React from 'react';
import { ArrowRight, FileText, Layers, Target, CheckCircle2 } from 'lucide-react';

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-extrabold text-white">How SkillGap AI Works</h1>
        <p className="text-sm text-slate-400">Step-by-step workflow for Candidates and Recruiters</p>
      </div>

      <div className="space-y-6">
        {[
          { step: '01', title: 'Upload Resume & Extract Skills', text: 'Our AI service parses your PDF or DOCX file to extract programming languages, frameworks, tools, education, and ATS score breakdown.' },
          { step: '02', title: 'Target Role Skill Gap Analysis', text: 'Select a target job title (e.g. Full Stack Engineer). The system identifies your skill strengths and pinpoints missing skills.' },
          { step: '03', title: 'Smart AI Job Matching', text: 'Jobs posted by verified recruiters are ranked by compatibility match % (40% Tech Skills, 20% Exp, 15% Edu, 25% ATS/Projects).' },
          { step: '04', title: 'Apply with AI Cover Letter & Track Kanban', text: 'Generate customized cover letters and track live progress across stages: Applied -> Interview -> Accepted / Feedback.' }
        ].map((s, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-2xl border border-slate-800 flex items-start gap-4">
            <span className="text-2xl font-black text-indigo-400 bg-indigo-950/80 px-3 py-1 rounded-xl border border-indigo-500/30">{s.step}</span>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white">{s.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
