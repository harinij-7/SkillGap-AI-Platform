import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Github, Twitter, Linkedin, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span className="font-extrabold text-lg text-white">SkillGap <span className="gradient-text">AI</span></span>
          </Link>
          <p className="text-xs text-slate-400 leading-relaxed">
            AI-powered recruitment SaaS platform bridging candidate skills and job requirements with transparent matching algorithms and 30-day career growth roadmaps.
          </p>
          <div className="flex items-center gap-3 text-slate-400">
            <Github className="w-4 h-4 hover:text-white cursor-pointer" />
            <Twitter className="w-4 h-4 hover:text-white cursor-pointer" />
            <Linkedin className="w-4 h-4 hover:text-white cursor-pointer" />
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Candidate Tools</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link to="/candidate/resume-scanner" className="hover:text-indigo-400">AI Resume Scanner</Link></li>
            <li><Link to="/candidate/my-skills" className="hover:text-indigo-400">Skill Inventory</Link></li>
            <li><Link to="/candidate/skill-gap" className="hover:text-indigo-400">Skill Gap Detector</Link></li>
            <li><Link to="/candidate/jobs" className="hover:text-indigo-400">Smart Job Matching</Link></li>
            <li><Link to="/candidate/roadmap" className="hover:text-indigo-400">30-Day Career Roadmap</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Recruiter Platform</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link to="/company/post-job" className="hover:text-indigo-400">Post Job & Extract Skills</Link></li>
            <li><Link to="/company/applicants" className="hover:text-indigo-400">Applicant Kanban Board</Link></li>
            <li><Link to="/company/candidate-search" className="hover:text-indigo-400">AI Candidate Matching</Link></li>
            <li><Link to="/company/verification" className="hover:text-indigo-400">Company Verification</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Platform Guarantee</h4>
          <div className="p-3 glass-card rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" /> 100% Transparent Weights
            </div>
            <p className="text-[11px] text-slate-400">
              No random scores. Matching powered by 40% Tech Skills, 20% Exp, 15% Edu, 10% Resume Quality, 10% Projects, 5% Certs.
            </p>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-800/60 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-500">
        <p>© 2026 SkillGap AI Platform. Built as a complete functional full-stack project.</p>
        <p className="mt-2 sm:mt-0 font-mono text-slate-400">Tagline: "Don't just find a job. Understand why you match it."</p>
      </div>
    </footer>
  );
};
