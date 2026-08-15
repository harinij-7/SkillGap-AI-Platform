import React from 'react';
import { Sparkles, FileText, Target, Zap, CheckCircle2, Cpu, Calendar, ShieldCheck } from 'lucide-react';

export const FeaturesPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-extrabold text-white">Full Platform Feature Suite</h1>
        <p className="text-sm text-slate-400">Everything needed for candidates and recruiters in a single AI SaaS app.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'AI ATS Resume Scanner', desc: 'Parses PDF/DOCX resumes, outputs 0-100 score breakdown across Skills, Experience, Projects, Education, Formatting, and ATS filters.', icon: FileText, color: 'text-indigo-400' },
          { title: 'Skill Gap Detector', desc: 'Compares your skill inventory against target roles, categorizing skills into Strong, Intermediate, Beginner, and Missing Gaps.', icon: Target, color: 'text-emerald-400' },
          { title: 'Smart Job Recommendation', desc: 'Rank jobs dynamically by compatibility percentage (80%+ match) with transparent explanations.', icon: Zap, color: 'text-amber-400' },
          { title: '30-Day Growth Roadmap', desc: 'Week-by-week personalized learning checklist with recommended resources to master missing skills.', icon: Sparkles, color: 'text-cyan-400' },
          { title: 'Recruiter Kanban Pipeline', desc: 'Manage hiring stages from Applied -> Under Review -> Shortlisted -> Interview -> Accepted / Rejected.', icon: Cpu, color: 'text-violet-400' },
          { title: 'Interview Scheduler', desc: 'Schedule technical, HR, and system design rounds with direct video call links.', icon: Calendar, color: 'text-rose-400' },
        ].map((f, i) => (
          <div key={i} className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
            <f.icon className={`w-8 h-8 ${f.color}`} />
            <h3 className="text-lg font-bold text-white">{f.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
