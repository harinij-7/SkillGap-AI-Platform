import React from 'react';
import { Sparkles, ShieldCheck, Target, Layers } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> ABOUT SKILLGAP AI
        </div>
        <h1 className="text-4xl font-extrabold text-white">Bridging the Gap Between Talent & Opportunity</h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Tagline: "Don't just find a job. Understand why you match it."
        </p>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-indigo-500/30 space-y-6 text-sm text-slate-300 leading-relaxed">
        <p>
          SkillGap AI is an end-to-end recruitment SaaS platform engineered to eliminate silent resume rejections. By extracting raw skill inventories from candidate resumes, scoring them against industry ATS criteria, and matching them with open positions using a 100% transparent weighted algorithm, candidates gain full visibility into why they qualify for or miss out on top engineering roles.
        </p>

        <h3 className="text-lg font-bold text-white">Transparent 6-Pillar Matching Formula</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800"><strong className="text-indigo-400 block text-sm">40%</strong> Technical Skills Match</div>
          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800"><strong className="text-indigo-400 block text-sm">20%</strong> Experience Background</div>
          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800"><strong className="text-indigo-400 block text-sm">15%</strong> Education Qualification</div>
          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800"><strong className="text-indigo-400 block text-sm">10%</strong> Resume ATS Score</div>
          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800"><strong className="text-indigo-400 block text-sm">10%</strong> Practical Projects</div>
          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800"><strong className="text-indigo-400 block text-sm">5%</strong> Industry Certifications</div>
        </div>
      </div>
    </div>
  );
};
