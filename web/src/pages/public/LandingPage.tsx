import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, CheckCircle2, ShieldCheck, Target, 
  TrendingUp, Award, Layers, Search, Cpu, FileText, Zap, ChevronRight
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const [demoSkills, setDemoSkills] = useState(['React', 'Node.js', 'TypeScript', 'SQL']);
  const [demoTarget, setDemoTarget] = useState('Full Stack Engineer');

  return (
    <div className="space-y-24 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        
        {/* Glowing Ambient Background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/30 via-cyan-500/20 to-emerald-400/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-4xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-indigo-500/30 text-xs font-semibold text-indigo-300">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>AI-POWERED RECRUITMENT SAAS PLATFORM</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            "Don't just find a job. <br className="hidden sm:inline" />
            <span className="gradient-text">Understand why you match it."</span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Eliminate black-box job rejections. Extract skills from your resume, pinpoint exact missing requirements, get transparent compatibility scores, and follow 30-day AI roadmaps to get hired.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link 
              to="/role-selection"
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 group transition-all"
            >
              <span>Launch Platform</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link 
              to="/how-it-works"
              className="w-full sm:w-auto px-8 py-3.5 glass-card text-slate-200 hover:text-white font-semibold rounded-xl flex items-center justify-center gap-2"
            >
              <span>Explore How It Works</span>
            </Link>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12">
            {[
              { label: 'Technical Match Weight', val: '40%' },
              { label: 'Resume ATS Accuracy', val: '98.4%' },
              { label: 'Average Skill Uplift', val: '+35%' },
              { label: 'Recruiter Match Funnel', val: '100% Real' },
            ].map((m, idx) => (
              <div key={idx} className="glass-card p-4 rounded-xl text-center">
                <div className="text-2xl font-extrabold gradient-text">{m.val}</div>
                <div className="text-xs text-slate-400 mt-1">{m.label}</div>
              </div>
            ))}
          </div>

        </div>

      </section>

      {/* CORE PLATFORM WORKFLOW CONCEPT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            The Complete Closed-Loop Career Engine
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            From resume upload to recruiter feedback, every step feeds back into your career growth.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 text-center">
          {[
            { step: '1', title: 'Resume', icon: FileText, color: 'text-indigo-400' },
            { step: '2', title: 'Skills', icon: Layers, color: 'text-cyan-400' },
            { step: '3', title: 'Skill Gaps', icon: Target, color: 'text-amber-400' },
            { step: '4', title: 'Job Match', icon: Zap, color: 'text-emerald-400' },
            { step: '5', title: 'Application', icon: CheckCircle2, color: 'text-violet-400' },
            { step: '6', title: 'Feedback', icon: Cpu, color: 'text-rose-400' },
            { step: '7', title: 'Roadmap', icon: TrendingUp, color: 'text-sky-400' },
            { step: '8', title: 'Hired!', icon: Award, color: 'text-emerald-400' },
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-4 rounded-xl flex flex-col items-center justify-center space-y-2 relative group hover:-translate-y-1 transition-all">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Step {item.step}</span>
              <item.icon className={`w-6 h-6 ${item.color}`} />
              <span className="text-xs font-semibold text-white">{item.title}</span>
            </div>
          ))}
        </div>

      </section>

      {/* INTERACTIVE MATCH DEMO PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 rounded-2xl border border-indigo-500/30 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            <div className="space-y-4">
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-bold rounded-md">
                LIVE DEMO SIMULATION
              </span>
              <h3 className="text-2xl font-bold text-white">
                Transparent Weighted Job Compatibility Engine
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                See exactly how candidate skills, resume ATS score, and experience intersect to calculate your job compatibility score in real-time.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span><strong>40% Technical Skills:</strong> Matched vs Missing Skill Breakdown</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span><strong>20% Experience & 15% Education:</strong> Verified Background</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span><strong>25% Resume Quality, Projects & Certifications:</strong> Structured ATS Score</span>
                </div>
              </div>
            </div>

            {/* Interactive Card */}
            <div className="glass-card p-6 rounded-xl border border-slate-700 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-white text-lg">Senior Full Stack Developer</h4>
                  <p className="text-xs text-slate-400">TechPulse AI • San Francisco, CA (Hybrid)</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-emerald-400">92%</span>
                  <span className="text-[10px] text-slate-400 block">AI Match Score</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-300">Matched Skills (4/5):</span>
                <div className="flex flex-wrap gap-1.5">
                  {demoSkills.map((sk, i) => (
                    <span key={i} className="px-2.5 py-1 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 rounded-md text-xs font-medium">
                      ✓ {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-300">Missing Skill Gap:</span>
                <div className="flex gap-1.5">
                  <span className="px-2.5 py-1 bg-rose-950/60 border border-rose-500/40 text-rose-300 rounded-md text-xs font-medium">
                    ✕ Docker
                  </span>
                </div>
              </div>

              <div className="p-3 bg-slate-900/80 rounded-lg text-xs text-slate-300 border border-slate-800">
                <span className="font-bold text-indigo-400">AI Explanation:</span> Candidate satisfies 4 of 5 core required skills. Learning Docker will increase overall match rate to 98%.
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* RECRUITER & CANDIDATE DUAL CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="glass-card p-8 rounded-2xl space-y-4 border border-indigo-500/30">
          <div className="w-12 h-12 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">For Candidates</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Upload your resume to get instant ATS scores, manage your technical skill inventory, discover jobs ranked by compatibility, and execute custom 30-day growth plans.
          </p>
          <Link 
            to="/candidate/register" 
            className="inline-flex items-center gap-2 text-sm font-bold text-indigo-400 hover:text-indigo-300"
          >
            Create Candidate Account <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="glass-card p-8 rounded-2xl space-y-4 border border-cyan-500/30">
          <div className="w-12 h-12 rounded-xl bg-cyan-600/20 text-cyan-400 flex items-center justify-center font-bold">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">For Recruiters & Companies</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Post jobs with automated skill extraction, manage candidate Kanban hiring funnels, schedule interviews, view candidate ATS scores, and provide actionable feedback.
          </p>
          <Link 
            to="/company/register" 
            className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300"
          >
            Create Recruiter Account <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </section>

    </div>
  );
};
