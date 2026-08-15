import React from 'react';
import { Link } from 'react-router-dom';
import { User, Building2, ArrowRight, Sparkles } from 'lucide-react';

export const RoleSelectionPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-10">
      
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> SELECT YOUR PORTAL
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Choose How You Want to Experience SkillGap AI</h1>
        <p className="text-sm text-slate-400 max-w-lg mx-auto">
          Separate specialized portals for Job Seekers and Recruiter Companies sharing the same AI matching backend.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        
        {/* Candidate Card */}
        <div className="glass-panel p-8 rounded-2xl border border-indigo-500/30 text-left space-y-6 flex flex-col justify-between hover:border-indigo-500 transition-all">
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
              <User className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Candidate Portal</h2>
              <p className="text-xs text-slate-400 mt-1">For job seekers, students, and engineers looking to analyze skills, detect gaps, and get AI matched.</p>
            </div>

            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">✓ Upload resume & view detailed ATS Score</li>
              <li className="flex items-center gap-2">✓ Manage technical skill inventory</li>
              <li className="flex items-center gap-2">✓ Get transparent job recommendations (80%+ match)</li>
              <li className="flex items-center gap-2">✓ Execute 30-day week-by-week growth roadmaps</li>
            </ul>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-800">
            <Link 
              to="/candidate/login" 
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-center block text-sm shadow-lg shadow-indigo-600/25"
            >
              Candidate Login
            </Link>
            <Link 
              to="/candidate/register" 
              className="w-full py-2.5 glass-card text-indigo-300 hover:text-white font-semibold rounded-xl text-center block text-sm"
            >
              Register Candidate Account
            </Link>
          </div>
        </div>

        {/* Company Card */}
        <div className="glass-panel p-8 rounded-2xl border border-cyan-500/30 text-left space-y-6 flex flex-col justify-between hover:border-cyan-500 transition-all">
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-cyan-600/20 text-cyan-400 flex items-center justify-center">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Company / Recruiter Portal</h2>
              <p className="text-xs text-slate-400 mt-1">For recruiters, hiring managers, and HR teams looking to post jobs, rank candidate profiles, and manage funnels.</p>
            </div>

            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">✓ Submit company verification documents</li>
              <li className="flex items-center gap-2">✓ Post jobs with automated AI skill extraction</li>
              <li className="flex items-center gap-2">✓ Manage hiring Kanban (Applied -&gt; Accepted)</li>
              <li className="flex items-center gap-2">✓ Schedule interviews & provide rejection feedback</li>
            </ul>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-800">
            <Link 
              to="/company/login" 
              className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl text-center block text-sm shadow-lg shadow-cyan-600/25"
            >
              Recruiter Login
            </Link>
            <Link 
              to="/company/register" 
              className="w-full py-2.5 glass-card text-cyan-300 hover:text-white font-semibold rounded-xl text-center block text-sm"
            >
              Register Company Account
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};
